-- Move legacy JSONB CAPA actions into the normalized relational table.
-- Idempotent: existing action IDs are not overwritten.
insert into public.capa_actions (
  id, organization_id, finding_id, description, owner, due_date,
  status, kind, created_by
)
select
  (a.value->>'id')::uuid,
  f.organization_id,
  f.id,
  coalesce(a.value->>'description', ''),
  coalesce(nullif(a.value->>'owner', ''), 'Não atribuído'),
  nullif(a.value->>'dueDate', '')::date,
  coalesce(nullif(a.value->>'status', ''), 'Pendente')::public.capa_action_status,
  coalesce(nullif(a.value->>'kind', ''), 'Corretiva'),
  f.created_by
from public.findings f
cross join lateral jsonb_array_elements(coalesce(f.actions, '[]'::jsonb)) as a(value)
where jsonb_typeof(coalesce(f.actions, '[]'::jsonb)) = 'array'
  and coalesce(a.value->>'id', '') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
on conflict (id) do nothing;

create index if not exists capa_actions_finding_created_idx
  on public.capa_actions (finding_id, created_at);
