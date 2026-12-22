-- Complete audit coverage for CAPA records, actions and evidence metadata.
drop trigger if exists audit_findings on public.findings;
create trigger audit_findings after insert or update or delete on public.findings for each row execute function private.audit_row();
drop trigger if exists audit_capa_actions on public.capa_actions;
create trigger audit_capa_actions after insert or update or delete on public.capa_actions for each row execute function private.audit_row();
drop trigger if exists audit_evidence_metadata on public.evidence_metadata;
create trigger audit_evidence_metadata after insert or update or delete on public.evidence_metadata for each row execute function private.audit_row();
drop trigger if exists touch_findings_updated_at on public.findings;
create trigger touch_findings_updated_at before update on public.findings for each row execute function private.touch_updated_at();
drop trigger if exists touch_capa_actions_updated_at on public.capa_actions;
create trigger touch_capa_actions_updated_at before update on public.capa_actions for each row execute function private.touch_updated_at();
create index if not exists audit_events_org_entity_date_idx on public.audit_events(organization_id,entity_id,occurred_at desc);
create index if not exists evidence_metadata_finding_date_idx on public.evidence_metadata(organization_id,finding_id,created_at desc);
