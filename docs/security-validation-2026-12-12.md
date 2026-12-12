# Security validation — 2026-12-12

Staging SQL transaction: anon role with empty request headers received SQLSTATE 42501 for epic_allowed_owner, epic_claim_delivery, epic_finish_delivery, epic_submit and epic_visit. Simulated authenticated non-admin with user_metadata.role=admin returned false from epic_is_admin and received 42501 from epic_metrics. Transaction rolled back. Seven checks passed.

Prior advisor findings remain open for architectural review: five anonymous and two authenticated SECURITY DEFINER RPC warnings; production leaked-password protection disabled. Four public tables have RLS enabled and no anonymous SELECT or INSERT grants in both environments. Tests are not a full penetration test or HTTP authentication validation.

Release gates: apply tested editorial recursion migration to production only with release authorization; verify actual browser intake and authenticated CRM; review pilot coverage and content; owner approval; final image replacement and visual check. No production changes or SEO approvals performed.
