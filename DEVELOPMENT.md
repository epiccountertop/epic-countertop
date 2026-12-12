# Development

See [README.md](README.md) for local setup, Supabase migrations, owner onboarding, Vercel deployment, DNS, notifications, and analytics.

The public site lives in app/. Shared content and server-only integrations live in lib/. The CRM UI is in app/admin/ and calls private authenticated routes in app/api/admin/. Use the locked dependencies with npm ci.
