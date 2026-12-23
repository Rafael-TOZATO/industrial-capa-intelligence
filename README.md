<p align="center">
  <img src="banner_industrial_capa_intelligence.gif" alt="Industrial CAPA Intelligence — Gestão de Não Conformidades, Análise de Causa Raiz e Ações Corretivas e Preventivas" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Industrial-Quality%20Governance-0B7285?style=for-the-badge" alt="Industrial Quality Governance" />
  <img src="https://img.shields.io/badge/CAPA-Corrective%20%26%20Preventive%20Actions-087F5B?style=for-the-badge" alt="CAPA" />
  <img src="https://img.shields.io/badge/Root%20Cause-Analysis-1971C2?style=for-the-badge" alt="Root Cause Analysis" />
  <img src="https://img.shields.io/badge/Continuous-Improvement-6741D9?style=for-the-badge" alt="Continuous Improvement" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=20232A" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Supabase-2.57-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase 2.57" />
  <img src="https://img.shields.io/badge/Vitest-2.1-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest 2.1" />
  <img src="https://img.shields.io/badge/ESLint-9-4B32C3?style=flat-square&logo=eslint&logoColor=white" alt="ESLint 9" />
</p>

# Industrial CAPA Intelligence

Skill operacional para agentes de IA conduzirem investigações de não conformidades industriais e ciclos CAPA com método, rastreabilidade e entregáveis verificáveis.

## Funcionalidades
- Caracterização factual e classificação de risco.
- Contenção e investigação de causa raiz.
- Planos de ações corretivas e preventivas.
- Acompanhamento de responsáveis, prazos e evidências.
- Verificação de eficácia e critérios de encerramento.
- Relatórios estruturados e exportações quando solicitadas.

**Independência:** o fluxo principal funciona diretamente no agente, com as informações fornecidas pelo usuário. Não depende do aplicativo hospedado pelo autor, de endpoint privado, conta, banco ou credencial do criador.

## Como utilizar
1. Instale o pacote em um agente compatível com Agent Skills.
2. Descreva a não conformidade e informe os requisitos e evidências disponíveis.
3. Solicite a condução do ciclo CAPA conforme `SKILL.md`.
4. Revise as hipóteses e ações com a equipe técnica.
5. Aprove formalmente a avaliação de eficácia antes do encerramento.

## Estrutura
- `SKILL.md`: instruções sequenciais do agente.
- `supabase/schema.sql`: esquema de referência opcional para projeto próprio.
- `docs/quickstart.md`: guia rápido.
- `docs/data-dictionary.md`: entidades e campos.
- `docs/security.md`: controles e recomendações.

## Persistência opcional
A skill não exige banco de dados. Se a organização desejar persistência estruturada, `supabase/schema.sql` oferece uma base Supabase com tabelas, relacionamentos, funções, RLS, auditoria e bucket privado. Revise e teste em projeto próprio antes de produção. O pacote não contém credenciais ou endpoints do autor.

Ferramenta complementar: [Supabase Database Builder — Agensi](https://www.agensi.io/skills/supabase-database-builder).

## Limites
A skill apoia a análise e a documentação; não substitui procedimentos internos, autoridade técnica, auditoria independente ou avaliação de conformidade normativa. Recomendações geradas por IA devem ser validadas antes da implementação.
