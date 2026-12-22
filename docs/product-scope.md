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

## Limites da versão atual
O MVP inicial é uma demonstração funcional local com persistência no navegador. Não oferece multiusuário, backend central, anexos, controle de acesso ou trilha de auditoria. Não deve ser usado como sistema oficial até que esses controles sejam implementados e validados.