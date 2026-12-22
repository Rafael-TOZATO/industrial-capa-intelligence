# Segurança

- Supabase Auth fornece identidade; RLS limita acesso por organização.
- O bucket de evidências é privado e utiliza o UUID da organização como primeiro segmento do caminho.
- A chave publishable pode ser usada no cliente conforme a documentação Supabase; a service-role key nunca deve ser incluída no navegador, ZIP ou repositório.
- Teste leitura, inserção, atualização e exclusão com usuários de organizações distintas.
- Configure MFA, proteção contra senhas comprometidas, confirmação de e-mail, backups e retenção no painel do seu próprio projeto.
- O SQL cria a base de dados e as políticas descritas, mas não configura todas as opções de autenticação do painel nem substitui revisão de segurança.
