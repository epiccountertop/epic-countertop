# EPIC Countertop

Florida countertop estimates, local service pages, and a private sales dashboard. Built with Next.js App Router, TypeScript, Supabase PostgreSQL and Auth, and Vercel.

## Install

Use Node.js 22 or later. Run `npm ci`, copy `.env.example` to `.env.local`, configure Supabase, then run `npm run dev`. Run `npm run build` for a production check. The interface uses US English.

## Database and owner access

Apply the SQL migrations in `supabase/migrations` in filename order, once, through Supabase migrations or the SQL Editor. The first migration handles both a new installation and the original EPIC CRM schema. It preserves existing rows. The production project already has this migration.

Generate a 32-byte secret with a password manager or `openssl rand -hex 32`. Put the raw secret only in the server environment as EPIC_INTAKE_SECRET. Calculate the SHA-256 hex digest of that exact string. Through the private SQL Editor, register the digest and the approved lowercase owner email.

```sql
insert into epic_private.intake_keys(token_hash) values ('<sha256-hex-digest>') on conflict do nothing;
insert into epic_private.admin_emails(email) values ('<approved-owner-email>') on conflict do nothing;
```

Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY. Set LEADS_ENABLED to true once configured. Public clients cannot read lead records. The server submits through a credential-gated RPC. Authenticated, confirmed, allowlisted owners access lead and settings data under row-level security. The app needs no Supabase service-role key.

In Supabase Authentication URL Configuration, set Site URL to the production origin and add the production /admin URL to allowed redirects. In /admin, choose **First-time access**, enter the approved email and a password, confirm the verification email, then sign in. Existing owners can sign in immediately or use **Forgot password?**. Configure a production SMTP provider in Supabase if its default Auth email restrictions apply. Estimate notifications are separate from Auth emails.

## Deploy and domain

1. Import the existing GitHub repository into the EPIC Vercel project. Use the Next.js preset and the repository root. Add the variables from .env.example to the intended environment.
2. Push a reviewed commit to main. Check the production deployment and submit a controlled test with a verified Florida ZIP. A confirmation includes an EPIC protocol only after PostgreSQL accepts the record.
3. Add epiccountertopfl.com to the project’s Domains settings. At the domain’s DNS provider, set the root A record to the IP Vercel recommends for that project. If using www, add it to Vercel and apply its suggested CNAME. Preserve existing mail records. Wait for DNS and TLS verification.
4. After the domain serves the deployment, set SITE_URL to https://epiccountertopfl.com, update Supabase Auth redirect URLs, and redeploy. Submit /sitemap.xml for the verified domain in Google Search Console.

## Delivery and measurement

Set EPIC_EMAIL_TO, EPIC_EMAIL_FROM, and RESEND_API_KEY after verifying the sending domain in Resend. Each accepted estimate queues a message in the same database transaction. Delivery is attempted immediately when credentials are available. Vercel retries queued messages daily. Set CRON_SECRET on Vercel. The dashboard reports email jobs awaiting delivery. Provider acceptance and delivery to the recipient’s inbox are distinct. Twilio and Meta CAPI are optional.

Set public analytics IDs before the build. Google Ads accepts AW-…/label. When using GTM, configure Google tags from the dataLayer events PageView, FormStart, FormStepCompleted, Lead, and EstimateRequested. Meta browser/server events share a receipt event ID. Public confirmation and conversion events require a committed lead. Optional advertising tags honor Global Privacy Control.

The default experience uses the approved photo. EPIC_VARIANT_B_PERCENT controls the share of new visitors seeing the direct form. The 30-day first-party assignment is stable. The dashboard compares unique visitors, requests, and wins. Financial metrics use recorded all-time ad spend. Operational dates use America/New_York.

## Content and coverage

The same six questions run on the home variant, service pages, local pages, and /free-estimate. The owner confirmed statewide coverage. EXCLUDED_FL_ZIPS can suspend individual ZIPs. The local US GeoNames postal directory contains 1,473 Florida entries. Zippopotam.us checks unlisted five-digit codes. Network failures leave an unverified ZIP blocked until it can be checked.

Local pages are curated in lib/areas.ts. Each city has a hub and a material-specific design brief. Add new combinations only with confirmed coverage and useful original content. The gallery uses design inspiration. The header displays two proportional crops of the original EPIC artwork; the four project images come from the approved model. The hero and material illustrations are generated design references.

Postal location data is adapted from [GeoNames postal codes](https://www.geonames.org/postalcode/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
