# Orientações para agentes e desenvolvimento

- Preservar o escopo de gestão industrial de não conformidades e CAPA.
- Não declarar conformidade com ISO 9001 ou qualquer norma sem avaliação formal.
- Não remover a ressalva de armazenamento local enquanto não existir backend seguro.
- Não incluir dados reais de clientes, colaboradores ou fornecedores em fixtures.
- Priorizar rastreabilidade, integridade dos dados, segurança, acessibilidade e testes.
- Executar `npm run typecheck`, `npm run build` e `npm run test` antes de propor merge.
- Mudanças de modelo de dados devem incluir estratégia de migração e testes.
- Não introduzir credenciais, tokens ou segredos no repositório.
- Manter documentação do estado real do produto sincronizada com a implementação.