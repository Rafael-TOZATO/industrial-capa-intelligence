-- Security hardening and reliability: keep the platform event-trigger function private,
-- remove a duplicate unique index, and avoid deleting records absent from a stale client cache.
revoke all on function public.rls_auto_enable() from public;
revoke all on function public.rls_auto_enable() from anon;
revoke all on function public.rls_auto_enable() from authenticated;
drop index if exists public.findings_org_code_unique;
