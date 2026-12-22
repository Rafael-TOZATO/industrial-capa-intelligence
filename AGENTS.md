# Orientações para agentes e desenvolvimento

## Escopo
- Preservar o foco em gestão industrial de não conformidades, análise de causa raiz e CAPA.
- Manter isolamento por organização e respeitar as políticas Row Level Security do Supabase.
- Não declarar conformidade com ISO 9001, certificação regulatória ou acreditação independente sem avaliação formal.

## Arquitetura e dados
- A persistência de produção utiliza Supabase Auth e PostgreSQL.
- As ações CAPA devem ser lidas e gravadas em `public.capa_actions`; não reintroduzir persistência primária em `findings.actions` JSONB.
- O JSONB legado é mantido apenas para compatibilidade histórica. Mudanças de modelo devem incluir migração idempotente e estratégia de compatibilidade.
- Evidências devem permanecer no bucket privado, com autorização aplicada por RLS e caminhos segregados por organização.
- Nunca expor service-role keys, senhas, tokens, hCaptcha secret ou outros segredos no frontend, repositório, logs ou artefatos.

## Qualidade e segurança
- Priorizar rastreabilidade, integridade, concorrência segura, segurança, acessibilidade e testes.
- Não incluir dados reais de clientes, colaboradores ou fornecedores em fixtures.
- Executar `npm run typecheck`, `npm run test`, `npm run lint` e `npm run build` antes de propor merge.
- Mudanças em RLS, autenticação, auditoria, evidências ou persistência exigem testes de regressão apropriados.
- Manter README, escopo do produto e certificado sincronizados com o estado real da implementação.

## Publicação e homologação
- A versão de produção está homologada para publicação controlada conforme `docs/certificado-homologacao-operacional.md`.
- Registrar evidências de testes reais e automatizados; não afirmar que um teste foi executado sem evidência ou confirmação expressa do responsável pelo produto.
- O certificado interno não equivale a certificação ISO, auditoria independente ou garantia regulatória.
