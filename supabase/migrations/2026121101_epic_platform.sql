begin;
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create schema if not exists epic_private;
revoke all on schema epic_private from public, anon, authenticated;

-- Fresh installs and the original EPIC CRM both start here.
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 name text not null, email text not null, phone text not null, zip text not null, city text not null,
 project text not null, material text not null, size text not null, timeline text not null,
 consent boolean not null, source text not null default 'website', status text not null default 'new', notes text not null default ''
);
create table if not exists public.lead_events (
 id uuid primary key default gen_random_uuid(), lead_id uuid not null references public.leads(id) on delete cascade,
 created_at timestamptz not null default now(), event_type text not null, details text not null default ''
);
alter table public.leads rename column name to full_name;
alter table public.leads rename column zip to zip_code;
alter table public.leads rename column project to project_type;
alter table public.leads rename column size to project_size;
alter table public.leads rename column consent to consent_estimate;
alter table public.leads rename column notes to internal_notes;
alter table public.leads rename column source to traffic_source;
alter table public.leads drop constraint if exists leads_status_check;
update public.leads set status=case status when 'new' then 'New Lead' when 'contacted' then 'Contacted'
 when 'estimate_scheduled' then 'Estimate Scheduled' when 'quoted' then 'Estimate Sent' when 'won' then 'Closed Won'
 when 'lost' then 'Closed Lost' else status end;
alter table public.leads alter column status set default 'New Lead';
create sequence epic_private.lead_no start 1001;
alter table public.leads
 add column lead_code text unique, add column request_id uuid unique,
 add column state text not null default 'FL' check(state='FL'), add column landing_page text,
 add column utm_source text, add column utm_medium text, add column utm_campaign text, add column utm_content text, add column utm_term text,
 add column gclid text, add column fbclid text, add column ad_click_id text, add column ab_variant text check(ab_variant in ('A','B')),
 add column consent_promo boolean not null default false, add column consent_timestamp timestamptz,
 add column consent_version text, add column estimated_value numeric(14,2) not null default 0 check(estimated_value>=0),
 add column final_sale_value numeric(14,2) not null default 0 check(final_sale_value>=0),
 add constraint epic_status check(status in ('New Lead','Contacted','Estimate Scheduled','Estimate Sent','Negotiating','Closed Won','Closed Lost')),
 add constraint epic_consent check(consent_estimate),
 add constraint epic_phone check(phone ~ '^[0-9]{10}$'), add constraint epic_zip check(zip_code ~ '^[0-9]{5}$');
update public.leads set lead_code='EPIC-'||to_char(created_at at time zone 'America/New_York','YYYY')||'-'||nextval('epic_private.lead_no'), consent_timestamp=created_at;
alter table public.leads alter column lead_code set not null,alter column consent_timestamp set not null;
create index epic_leads_email on public.leads(lower(email),created_at desc);
create index epic_leads_phone on public.leads(phone,created_at desc);
create index epic_leads_date on public.leads(created_at desc,id);
create table public.admin_settings (id boolean primary key default true check(id),ad_spend numeric(14,2) not null default 0 check(ad_spend>=0));
insert into public.admin_settings default values;
create table epic_private.admin_emails (email text primary key);
create table epic_private.intake_keys (token_hash text primary key);
create table epic_private.rate_limits (ip_hash text primary key, bucket timestamptz not null, hits int not null);
create table epic_private.visits (visitor_id uuid primary key,variant text not null check(variant in ('A','B')),created_at timestamptz not null default now());
create table epic_private.delivery (
 id uuid primary key default gen_random_uuid(),lead_id uuid not null references public.leads on delete cascade,
 channel text not null check(channel in ('email','sms','meta')),attempts int not null default 0,next_at timestamptz not null default now(),
 lease uuid, delivered_at timestamptz,last_error text,unique(lead_id,channel)
);
create index epic_pending_deliveries on epic_private.delivery(channel,next_at) where delivered_at is null;
create function public.epic_is_admin() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.users u join epic_private.admin_emails e on e.email=lower(u.email)
 where u.id=(select auth.uid()) and u.email_confirmed_at is not null);
$$;
create function epic_private.check_server() returns void language plpgsql stable security definer set search_path='' as $$
declare tok text := current_setting('request.headers',true)::jsonb->>'x-epic-token';
begin
 if tok is null or not exists(select 1 from epic_private.intake_keys where token_hash=encode(extensions.digest(tok,'sha256'),'hex')) then raise exception 'forbidden' using errcode='42501';end if;
end;
$$;
create function public.epic_allowed_owner(candidate text) returns boolean language plpgsql stable security definer set search_path='' as $$
begin perform epic_private.check_server();return exists(select 1 from epic_private.admin_emails where email=lower(trim(candidate)));end;
$$;
alter table public.leads enable row level security;
alter table public.admin_settings enable row level security;
alter table public.lead_events enable row level security;
revoke all on public.leads,public.lead_events,public.admin_settings from anon,authenticated,public;
grant select,delete on public.leads to authenticated;
grant update(status,estimated_value,final_sale_value,internal_notes) on public.leads to authenticated;
grant select on public.admin_settings,public.lead_events to authenticated;
grant update(ad_spend) on public.admin_settings to authenticated;
create policy epic_read on public.leads for select to authenticated using ((select public.epic_is_admin()));
create policy epic_update on public.leads for update to authenticated using ((select public.epic_is_admin())) with check ((select public.epic_is_admin()));
create policy epic_delete on public.leads for delete to authenticated using ((select public.epic_is_admin()));
create policy epic_settings_read on public.admin_settings for select to authenticated using ((select public.epic_is_admin()));
create policy epic_settings_write on public.admin_settings for update to authenticated using ((select public.epic_is_admin())) with check ((select public.epic_is_admin()));
create policy epic_events_read on public.lead_events for select to authenticated using ((select public.epic_is_admin()));

create function public.epic_submit(p jsonb,ip_key text) returns jsonb language plpgsql security definer set search_path='' as $$
declare old public.leads%rowtype; fresh public.leads%rowtype; idem uuid:=(p->>'request_id')::uuid;
 mail text:=lower(trim(p->>'email')); tel text:=p->>'phone'; hits_now int; current_time_ timestamptz:=clock_timestamp();
begin
 perform epic_private.check_server();
 if idem is null or ip_key !~ '^[a-f0-9]{64}$' or jsonb_typeof(p)<>'object' or p->>'state'<>'FL' or
  coalesce((p->>'consent_estimate')::boolean,false) is not true or length(trim(p->>'full_name')) not between 2 and 120
  or length(mail)>254 or mail !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' or tel !~ '^[0-9]{10}$'
  or p->>'project_type' not in ('Kitchen countertops','Bathroom countertops','Outdoor kitchen','Other project')
  or p->>'material' not in ('Quartz','Granite','Marble','Quartzite','Not sure yet')
  or p->>'project_size' not in ('Under 30 sq. ft.','30–50 sq. ft.','Over 50 sq. ft.','Not sure yet')
  or p->>'timeline' not in ('As soon as possible','Within 30 days','Within 3 months','Just exploring') then raise exception 'invalid request';end if;
 -- Consistent lock order protects concurrent requests matching either contact identifier.
 perform pg_advisory_xact_lock(hashtextextended('i:'||idem,0));
 select * into old from public.leads where request_id=idem;
 if found then
  if lower(old.email)<>mail or old.phone<>tel then return jsonb_build_object('error','duplicate');end if;
  return jsonb_build_object('lead_code',old.lead_code,'event_id',old.id,'created',false);
 end if;
 insert into epic_private.rate_limits as r values(ip_key,current_time_,1) on conflict(ip_hash) do update set
 hits=case when r.bucket<=current_time_-interval '1 hour' then 1 else r.hits+1 end,
 bucket=case when r.bucket<=current_time_-interval '1 hour' then current_time_ else r.bucket end returning hits into hits_now;
 if hits_now>8 then return jsonb_build_object('error','rate');end if;
 perform pg_advisory_xact_lock(hashtextextended('e:'||mail,0));
 perform pg_advisory_xact_lock(hashtextextended('p:'||tel,0));
 if exists(select 1 from public.leads where created_at>=current_time_-interval '24 hours' and (lower(email)=mail or phone=tel)) then return jsonb_build_object('error','duplicate');end if;
 insert into public.leads (request_id,lead_code,full_name,email,phone,zip_code,city,state,project_type,material,project_size,timeline,
  landing_page,traffic_source,utm_source,utm_medium,utm_campaign,utm_content,utm_term,gclid,fbclid,ad_click_id,ab_variant,
  consent_estimate,consent_promo,consent_timestamp,consent_version)
 values(idem,'EPIC-'||to_char(current_time_ at time zone 'America/New_York','YYYY')||'-'||nextval('epic_private.lead_no'),
 trim(p->>'full_name'),mail,tel,p->>'zip_code',p->>'city','FL',p->>'project_type',p->>'material',p->>'project_size',p->>'timeline',
 p->>'landing_page',coalesce(p->>'traffic_source','Direct'),p->>'utm_source',p->>'utm_medium',p->>'utm_campaign',p->>'utm_content',
 p->>'utm_term',p->>'gclid',p->>'fbclid',coalesce(nullif(p->>'gclid',''),p->>'fbclid'),p->>'ab_variant',true,
 coalesce((p->>'consent_promo')::boolean,false),current_time_,'estimate-v1') returning * into fresh;
 insert into epic_private.delivery(lead_id,channel) values(fresh.id,'email');
 if p->>'enable_sms'='true' then insert into epic_private.delivery(lead_id,channel) values(fresh.id,'sms');end if;
 if p->>'enable_meta'='true' then insert into epic_private.delivery(lead_id,channel) values(fresh.id,'meta');end if;
 return jsonb_build_object('lead_code',fresh.lead_code,'event_id',fresh.id,'created',true);
end;
$$;
create function public.epic_visit(visitor uuid,variant_name text) returns void language plpgsql security definer set search_path='' as $$
begin perform epic_private.check_server();insert into epic_private.visits(visitor_id,variant) values(visitor,variant_name) on conflict do nothing;end;
$$;
create function public.epic_metrics() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not public.epic_is_admin() then raise exception 'forbidden' using errcode='42501';end if;
 return jsonb_build_object('visits',(select coalesce(jsonb_object_agg(variant,n),'{}') from (select variant,count(*) n from epic_private.visits group by variant) z),
 'pending_email',(select count(*) from epic_private.delivery where channel='email' and delivered_at is null));
end;
$$;
create function public.epic_claim_delivery(ch text,target_lead uuid default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare job epic_private.delivery%rowtype;
begin perform epic_private.check_server();
 select * into job from epic_private.delivery where delivered_at is null and channel=ch and next_at<=clock_timestamp()
 and (target_lead is null or lead_id=target_lead) order by next_at limit 1 for update skip locked;
 if not found then return null;end if;
 update epic_private.delivery set lease=gen_random_uuid(),next_at=clock_timestamp()+interval '10 minutes',attempts=attempts+1 where id=job.id returning * into job;
 return jsonb_build_object('id',job.id,'lease',job.lease,'attempts',job.attempts,'lead',(select to_jsonb(l) from public.leads l where l.id=job.lead_id));
end;
$$;
create function public.epic_finish_delivery(job uuid,lease_id uuid,ok boolean,failure text) returns void language plpgsql security definer set search_path='' as $$
begin perform epic_private.check_server();update epic_private.delivery set delivered_at=case when ok then now() end,
 next_at=now()+make_interval(mins=>least(720,5*attempts)),lease=null,last_error=left(failure,120)
 where id=job and lease=lease_id;end;
$$;
revoke all on all functions in schema epic_private from public,anon,authenticated;
revoke all on function public.epic_is_admin(),public.epic_metrics(),public.epic_allowed_owner(text),public.epic_submit(jsonb,text),public.epic_visit(uuid,text),public.epic_claim_delivery(text,uuid),public.epic_finish_delivery(uuid,uuid,boolean,text) from public,anon,authenticated;
grant execute on function public.epic_is_admin(),public.epic_metrics() to authenticated;
grant execute on function public.epic_allowed_owner(text),public.epic_submit(jsonb,text),public.epic_visit(uuid,text),public.epic_claim_delivery(text,uuid),public.epic_finish_delivery(uuid,uuid,boolean,text) to anon;
commit;
