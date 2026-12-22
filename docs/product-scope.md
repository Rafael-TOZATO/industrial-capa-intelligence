# Escopo de produto — Industrial CAPA Intelligence

## Problema
Equipes industriais precisam registrar desvios, investigar causas, acompanhar ações e demonstrar eficácia com informação organizada e rastreável.

## Perfis previstos
- Analista de Qualidade: registra e investiga ocorrências.
- Responsável de processo: executa ações atribuídas.
- Gestor da Qualidade: acompanha indicadores, aprova etapas e avalia eficácia.
- Administrador: configura organização, usuários e permissões.

## Entidades de domínio
- Não conformidade: código, origem, requisito, descrição, processo, severidade, responsável, datas e estado.
- Análise de causa: método, evidências, causas potenciais e causa validada.
- Ação: tipo corretiva/preventiva, descrição, responsável, prazo, evidência e estado.
- Verificação de eficácia: critério, resultado, evidência, avaliador e data.
- Auditoria: autor, data, operação, entidade e valores anteriores/posteriores.

## Regras de negócio essenciais
1. A ocorrência deve ter descrição objetiva, processo, origem e prioridade.
2. A causa raiz precisa ser documentada antes de validar o plano de ação.
3. Ação concluída exige evidência de implementação.
4. Encerramento requer verificação de eficácia registrada e aprovada.
5. Reabertura deve preservar o histórico anterior.
6. A priorização deve ser configurável pela organização e não inferida apenas por IA.

## Persistência e limites de homologação
A versão atual utiliza Supabase Auth, PostgreSQL, RLS por organização, armazenamento privado de evidências e eventos de auditoria. As ações CAPA são persistidas na tabela relacional `capa_actions`; os registros legados em `findings.actions` foram migrados por rotina idempotente e a aplicação lê/grava a tabela relacional. A homologação operacional integral permanece condicionada à execução documentada dos fluxos autenticados reais, testes multiusuário entre organizações, recuperação de backup e revisão dos alertas de segurança. Não declarar certificação ISO ou conformidade regulatória com base apenas na existência desses recursos.