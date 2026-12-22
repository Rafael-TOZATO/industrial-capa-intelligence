# Dicionário de dados

| Entidade | Finalidade | Campos principais |
|---|---|---|
| profiles | Perfil do usuário autenticado | id, full_name, created_at, updated_at |
| organizations | Unidade de segregação | id, name, created_by, created_at |
| organization_members | Vínculo e papel | organization_id, user_id, role |
| findings | Registro da não conformidade | code, title, area, source, description, severity, status, owner, root_cause, method, effectiveness |
| capa_actions | Ações vinculadas à ocorrência | finding_id, description, owner, due_date, status, kind |
| evidence_metadata | Metadados de evidências | finding_id, object_path, file_name, content_type, size_bytes, uploaded_by |
| audit_events | Histórico de operações | organization_id, actor_id, entity_type, entity_id, operation, old_data, new_data, occurred_at |

Papéis: admin, quality_manager, quality_analyst e process_owner. Prioridades: Baixa, Média, Alta e Crítica. Status da ocorrência: Aberta, Em análise, Ação em andamento, Aguardando eficácia e Encerrada. Status da ação: Pendente, Em andamento e Concluída.
