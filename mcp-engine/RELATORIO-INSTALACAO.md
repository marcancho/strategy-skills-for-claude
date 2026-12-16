# Relatório de instalação — GoldAgeing MCP Super Engine v1.0

Data: 16/12/2026 · Ambiente: sessão Claude Code na cloud (Linux, Node 22.23.5) · Comando de verificação: `npm test`

## Resultado dos testes (última execução)

| Ferramenta | Teste | Resultado |
|---|---|---|
| Playwright MCP 0.0.87 | Arranque + 25 ferramentas | PASS |
| | Navegação + snapshot (página local) | PASS |
| | Extração estruturada (`browser_evaluate`) | PASS |
| | Formulário: escrever + clicar (sem envio) | PASS |
| | Captura de ecrã | PASS |
| | Site externo (github.com) | PASS |
| Firecrawl MCP 3.43.1 | Arranque + 28 ferramentas (sem chave) | PASS |
| | Chamada real `firecrawl_scrape` | BLOCKED — rede do ambiente não resolve/permite `api.firecrawl.dev`; sem chave |
| Perplexity MCP 1.5.0 | Arranque + 5 ferramentas (chave fictícia) | PASS |
| | Chamada real `perplexity_search` | BLOCKED — proxy recusou `api.perplexity.ai`; sem chave |
| Composio SDK 0.35.0 | Importação do SDK | PASS |
| | Sessão + URL MCP alojado | BLOCKED — sem `COMPOSIO_API_KEY` |
| Integrado | Playwright → normalização → relatório RASCUNHO | PASS |

Total: 10 PASS · 3 BLOCKED · 0 FAIL.

## Estado por ferramenta
- **Playwright MCP — instalado e a funcionar (com evidência).**
- **Firecrawl MCP — instalado; servidor arranca; chamadas à API ainda sem verificação** (precisa de chave + acesso de rede).
- **Perplexity MCP — instalado; servidor arranca; chamadas à API ainda sem verificação** (API paga: precisa de autorização de despesa).
- **Composio — SDK instalado; integração MCP ainda sem verificação** (precisa de chave).

## Custos
0 € gastos. Nenhum serviço pago contratado.

## Permissões
Nenhuma conta criada, nenhuma chave pedida ou guardada, nenhuma ação externa executada.

## Ações pendentes
1. Decidir criar contas gratuitas Firecrawl e Composio e guardar as chaves como segredos do ambiente.
2. Permitir na rede do ambiente: `api.firecrawl.dev`, `backend.composio.dev` (e `api.perplexity.ai` se aprovado).
3. Autorizar ou recusar orçamento para a Perplexity.
4. Fornecer a lista dos 22 trabalhadores virtuais e a definição da LOLA (ver INTEGRACAO-LOLA.md).
5. Voltar a executar `npm test` com as chaves.
6. Acompanhar a correção da vulnerabilidade zod (GHSA-mrhx-c7xc-m3w5) nos pacotes Firecrawl e Perplexity.
