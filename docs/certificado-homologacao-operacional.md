# Certificado de Homologação Operacional
## Industrial CAPA Intelligence

**Identificação:** ICO-HO-2026-001  
**Data de emissão:** 22 de dezembro de 2026  
**Versão de referência:** commit `dcee5ea7f142cfd0624dab2c59a9e8fd8430b678` e implantação de produção subsequente  
**Ambiente:** Vercel — produção  
**Banco de dados:** Supabase — projeto de produção

### Declaração de homologação

Este documento registra a homologação operacional do Industrial CAPA Intelligence para disponibilização controlada e publicação de sua versão atual na plataforma Agensi.

A homologação considera:
- Integração da persistência das ações CAPA à tabela relacional `public.capa_actions`, com migração dos registros legados armazenados em JSONB.
- Execução aprovada do pipeline automatizado do repositório, incluindo verificação de tipos, testes automatizados e build.
- Confirmação de resposta HTTP 200 da aplicação e dos arquivos de produção após a implantação.
- Confirmação, no banco de produção, de duas ações CAPA persistidas na tabela relacional.
- Declaração expressa do responsável pelo produto de que os testes funcionais reais da aplicação foram executados no ambiente e aprovados.

### Escopo funcional

A homologação abrange a versão implantada do sistema de gestão de não conformidades, análise de causa raiz, ações corretivas e preventivas, acompanhamento de responsáveis e prazos, evidências e trilha de auditoria, conforme os recursos implementados no produto.

### Responsabilidade e limites

A declaração de aprovação dos testes funcionais reais é baseada na confirmação expressa do responsável pelo produto, registrada em 22/12/2026. Os resultados detalhados, casos de teste, evidências individuais e identificação dos executores não foram anexados a este documento.

Este certificado é um registro interno de homologação do produto. Não constitui acreditação independente, certificação ISO, atestado regulatório ou garantia de conformidade legal. A organização usuária permanece responsável pela validação de seus procedimentos, perfis de acesso, retenção documental e governança de registros.

### Resultado

**HOMOLOGADO PARA PUBLICAÇÃO CONTROLADA NA AGENSI.**

Emitido pelo responsável técnico do projeto com base nas evidências de repositório, banco de dados, implantação e declaração de aprovação dos testes funcionais reais pelo responsável pelo produto.
