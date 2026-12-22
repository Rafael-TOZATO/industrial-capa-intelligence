# Industrial CAPA Intelligence

Skill operacional para agentes de IA conduzirem investigações de não conformidades industriais e ciclos CAPA com método, rastreabilidade e entregáveis verificáveis.

## Funcionalidades da skill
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
A skill não exige banco de dados. Se a organização desejar persistência estruturada, o arquivo `supabase/schema.sql` oferece uma base Supabase com tabelas, relacionamentos, funções, RLS, auditoria e bucket privado. Revise e teste em projeto próprio antes de produção. O pacote não contém credenciais ou endpoints do autor.

Ferramenta complementar: [Supabase Database Builder — Agensi](https://www.agensi.io/skills/supabase-database-builder).

## Limites
A skill apoia a análise e a documentação; não substitui procedimentos internos, autoridade técnica, auditoria independente ou avaliação de conformidade normativa. Recomendações geradas por IA devem ser validadas antes da implementação.
