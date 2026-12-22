# Guia rápido

## Uso sem banco
1. Instale a skill em um agente compatível.
2. Descreva a ocorrência, o requisito afetado e as evidências.
3. Peça ao agente para seguir o fluxo do `SKILL.md`.
4. Revise risco, causa e plano CAPA com a equipe técnica.
5. Registre a decisão e valide a eficácia antes do encerramento.

## Persistência opcional com Supabase próprio
1. Crie um projeto Supabase sob controle da sua organização.
2. Revise `supabase/schema.sql` e adapte papéis e retenção.
3. Execute primeiro em ambiente de teste vazio.
4. Crie um usuário no Supabase Auth e confirme o e-mail conforme sua política.
5. Após autenticar, crie a organização chamando `public.create_organization(nome)`.
6. Teste permissões com usuários de duas organizações diferentes.
7. Configure MFA, proteção contra senhas comprometidas, backups e recuperação.
8. Só então considere armazenar registros operacionais reais.

O banco é opcional; a skill funciona sem executá-lo.
