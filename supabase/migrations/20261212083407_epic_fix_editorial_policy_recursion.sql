create function epic_private.has_seo_review(p_path text,p_version text) returns boolean language sql stable security definer set search_path='' as $$ select public.epic_is_admin() and exists(select 1 from public.epic_seo_reviews r where r.path=p_path and r.version=p_version and r.decision='reviewed') $$;
revoke all on function epic_private.has_seo_review(text,text) from public,anon;
grant execute on function epic_private.has_seo_review(text,text) to authenticated;
alter policy epic_seo_insert on public.epic_seo_reviews with check ((select public.epic_is_admin()) and reviewer=(select auth.uid()) and (decision='reviewed' or epic_private.has_seo_review(path,version)));
