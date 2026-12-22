-- Compatibility columns for the Supabase-backed React application.
-- Core multi-tenant tables, roles, RLS policies, audit triggers and evidence bucket
-- were provisioned in the Supabase project before this repository migration baseline.
alter table public.findings add column if not exists actions jsonb not null default '[]'::jsonb;
alter table public.findings add column if not exists effectiveness text not null default '';
alter table public.findings add column if not exists method text not null default '5 Porquês';
alter table public.findings add column if not exists root_cause text not null default '';
alter table public.findings add column if not exists description text not null default '';
alter table public.findings add column if not exists owner text not null default 'Não atribuído';
alter table public.findings add column if not exists source text not null default 'Inspeção';
alter table public.findings add column if not exists area text not null default 'Geral';
alter table public.findings add column if not exists severity public.capa_priority not null default 'Média';
alter table public.findings add column if not exists status public.capa_status not null default 'Aberta';
alter table public.findings add column if not exists code text;
create unique index if not exists findings_org_code_unique on public.findings(organization_id,code);
