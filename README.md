# Industrial CAPA Intelligence

![Industrial CAPA Intelligence](./banner_industrial_capa_intelligence.gif)

[![CI](https://github.com/Rafael-TOZATO/industrial-capa-intelligence/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rafael-TOZATO/industrial-capa-intelligence/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Quality Management](https://img.shields.io/badge/Domain-Industrial%20Quality-0B7285)
![CAPA](https://img.shields.io/badge/Workflow-CAPA-157347)
![Status](https://img.shields.io/badge/Stage-Homologado%20para%20publica%C3%A7%C3%A3o%20controlada-success)

Plataforma para registrar não conformidades, estruturar análise de causa raiz, acompanhar ações corretivas e preventivas e documentar a verificação de eficácia.

## Estado atual

**Sistema CAPA com backend multi-organização e homologação operacional concluída para publicação controlada.** A aplicação possui autenticação por e-mail/senha com hCaptcha, organizações, persistência PostgreSQL, segregação por RLS, cadastro e investigação de não conformidades, ações CAPA persistidas na tabela relacional `capa_actions`, anexos privados e histórico de auditoria. A homologação operacional foi registrada em 22/12/2026 com base nas evidências técnicas e na confirmação do responsável pelo produto de que os testes funcionais reais foram executados e aprovados.

> Governança: a aplicação registra dados operacionais e histórico técnico, mas não substitui a validação dos procedimentos internos, a definição de critérios de eficácia nem a aprovação formal da Qualidade. O armazenamento local não é utilizado como banco de dados.

## Executar localmente

- Node.js 20.19+ ou 22.12+
- npm

```bash
npm install
npm run dev
```

Verificações:

```bash
npm run typecheck
npm run test
npm run build
npm run lint
```

## Integração Supabase\n\nO cliente utiliza Supabase Auth para sessões e PostgreSQL para persistência. As tabelas multi-organização aplicam Row Level Security. A chave publishable pode estar no frontend; a chave service-role nunca deve ser exposta ao navegador. Configure as variáveis de ambiente também no ambiente local. As migrações versionadas ficam em `supabase/migrations/`.\n\nO primeiro usuário deve criar uma conta, confirmar o e-mail se a confirmação estiver habilitada no projeto e criar uma organização pela interface.\n\n## Fluxo funcional

1. Registrar uma não conformidade com área, origem, prioridade, descrição e responsável.
2. Abrir o registro para selecionar a metodologia de análise e documentar a causa raiz.
3. Atualizar o status conforme a investigação e o tratamento avançam.
4. Registrar ações corretivas ou preventivas, responsáveis e situação de execução.
5. Registrar a verificação de eficácia e encerrar o ciclo quando houver evidência adequada.
6. Consultar, filtrar e exportar os registros em CSV.

## Persistência relacional das ações CAPA\n\nAs ações são armazenadas em `public.capa_actions`, vinculadas à ocorrência por `finding_id` e à organização por `organization_id`. `src/storage.ts` carrega as ações normalizadas e grava alterações na tabela relacional. A migração `20261222030000_normalize_capa_actions.sql` realiza o backfill idempotente dos registros legados presentes em `findings.actions` (JSONB). O campo JSONB permanece apenas como compatibilidade histórica; novas gravações da aplicação o mantêm vazio. A leitura conserva fallback para registros legados ainda não migrados.\n\nA migração foi aplicada ao projeto Supabase de produção. Na verificação posterior, foram encontrados 2 registros em `capa_actions` e 1 ocorrência com conteúdo legado JSONB. O responsável pelo produto confirmou a execução e aprovação dos testes funcionais reais.\n\n## Estado de homologação\n\nA homologação operacional para publicação controlada foi emitida com base na confirmação do responsável pelo produto sobre os testes reais e nas verificações automatizadas e técnicas registradas. O certificado é interno e não equivale a acreditação independente, certificação ISO ou atestado regulatório. Os avisos de segurança e limites de infraestrutura permanecem documentados para governança contínua.\n\n## Certificado de homologação\n\nConsulte [Certificado de Homologação Operacional](docs/certificado-homologacao-operacional.md). O documento registra o escopo, a base de evidências e os limites da homologação.\n\n## Roadmap para evolução do produto

- Backend persistente e API versionada.
- Autenticação, autorização por perfil e segregação por organização.
- Gestão de ações CAPA individualizadas, responsáveis, prazos, evidências e notificações.
- Anexos com armazenamento seguro e trilha de auditoria.
- Workflow configurável, aprovações e histórico de alterações.
- Indicadores, relatórios PDF/Excel e painéis por unidade/processo.
- Testes unitários, integração, E2E, segurança e acessibilidade.
- Política de backup, retenção, privacidade e recuperação de desastre.

## Estrutura

- `src/App.tsx`: interface e fluxo do MVP.
- `src/types.ts`: modelos e estados do domínio.
- `src/storage.ts`: repositório de persistência Supabase.\n- `src/supabase.ts`: cliente Supabase e configuração de sessão.\n- `supabase/migrations/`: migrações SQL versionadas.
- `src/styles.css`: identidade visual responsiva.
- `docs/product-scope.md`: escopo funcional e regras de negócio.

## Princípio de qualidade

O software apoia o processo de tratamento, mas não determina automaticamente conformidade com ISO 9001, requisitos regulatórios ou eficácia de ações. A decisão deve ser sustentada por critérios definidos e evidências verificáveis.

## Licença

A definir antes de qualquer distribuição comercial.


## Proteção CAPTCHA

A autenticação utiliza hCaptcha nos fluxos de login, cadastro e solicitação de recuperação de senha. Configure `VITE_HCAPTCHA_SITEKEY` na Vercel para os ambientes Production, Preview e Development. A Sitekey é pública e pode ser disponibilizada ao frontend. A Secret key deve permanecer exclusivamente no Supabase em Authentication → Proteção contra ataques; nunca a inclua em variáveis `VITE_`, no repositório ou no navegador. O token obtido pelo componente React é enviado ao Supabase Auth e descartado após cada tentativa. Para desenvolvimento local, adicione o domínio de teste permitido à configuração do site hCaptcha.


## Homologação operacional

A versão atual recebeu homologação operacional para publicação controlada na Agensi em 22/12/2026. O registro considera o CI aprovado, a implantação de produção confirmada, a persistência relacional das ações CAPA verificada no Supabase e a declaração do responsável pelo produto de que os testes funcionais reais foram executados e aprovados.

O certificado e seus limites de responsabilidade estão documentados em [Certificado de Homologação Operacional](docs/certificado-homologacao-operacional.md).
