# Industrial CAPA Intelligence

![Industrial CAPA Intelligence](./banner_industrial_capa_intelligence.gif)

[![CI](https://github.com/Rafael-TOZATO/industrial-capa-intelligence/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rafael-TOZATO/industrial-capa-intelligence/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Quality Management](https://img.shields.io/badge/Domain-Industrial%20Quality-0B7285)
![CAPA](https://img.shields.io/badge/Workflow-CAPA-157347)
![Status](https://img.shields.io/badge/Stage-MVP%20in%20development-orange)

Plataforma para registrar não conformidades, estruturar análise de causa raiz, acompanhar ações corretivas e preventivas e documentar a verificação de eficácia.

## Estado atual

**MVP funcional em desenvolvimento.** Esta primeira entrega inclui painel de indicadores, cadastro de ocorrências, classificação por prioridade, fluxo de status, registro de causa raiz, ações CAPA, verificação de eficácia, busca, filtros e exportação CSV.

> Importante: nesta versão os dados ficam no armazenamento local do navegador. Não há autenticação, banco de dados central, sincronização entre usuários, backup remoto ou trilha de auditoria inviolável. Não utilizar ainda como sistema oficial de registros regulados ou evidências de auditoria.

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

## Fluxo funcional

1. Registrar uma não conformidade com área, origem, prioridade, descrição e responsável.
2. Abrir o registro para selecionar a metodologia de análise e documentar a causa raiz.
3. Atualizar o status conforme a investigação e o tratamento avançam.
4. Registrar ações corretivas ou preventivas, responsáveis e situação de execução.
5. Registrar a verificação de eficácia e encerrar o ciclo quando houver evidência adequada.
6. Consultar, filtrar e exportar os registros em CSV.

## Roadmap para produto comercial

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
- `src/storage.ts`: persistência local versionada.
- `src/styles.css`: identidade visual responsiva.
- `docs/product-scope.md`: escopo funcional e regras de negócio.

## Princípio de qualidade

O software apoia o processo de tratamento, mas não determina automaticamente conformidade com ISO 9001, requisitos regulatórios ou eficácia de ações. A decisão deve ser sustentada por critérios definidos e evidências verificáveis.

## Licença

A definir antes de qualquer distribuição comercial.
