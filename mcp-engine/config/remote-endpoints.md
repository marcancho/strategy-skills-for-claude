# Endpoints MCP remotos (para Claude.ai, ChatGPT e Android)

Clientes sem processos locais (Claude.ai web/app Android, ChatGPT) só aceitam servidores MCP remotos
(Streamable HTTP) adicionados como conector personalizado. A autenticação é feita no próprio conector
(OAuth ou cabeçalho), nunca colando chaves em conversas.

| Ferramenta | Endpoint oficial | Autenticação | Notas |
|---|---|---|---|
| Firecrawl | `https://mcp.firecrawl.dev/v2/mcp` | Sem chave (plano gratuito limitado: scrape, search, parse) | Restantes ferramentas exigem chave |
| Firecrawl (OAuth) | `https://mcp.firecrawl.dev/v2/mcp-oauth` | OAuth na conta Firecrawl | Recomendado para Claude.ai / ChatGPT |
| Firecrawl (só pesquisa) | `https://mcp.firecrawl.dev/v2/mcp-search` | Ver documentação | 12 ferramentas de pesquisa |
| Perplexity | `https://api.perplexity.ai/mcp` | `Authorization: Bearer <chave>` | API paga |
| Composio | `session.mcp.url` gerado pelo SDK (`composio.create(userId, { mcp: true })`) | Chave Composio no servidor; OAuth por aplicação | URL contém token: tratar como segredo |
| Playwright | Sem endpoint alojado oficial | — | Local (stdio) ou `--port` em máquina própria |

Fonte: READMEs oficiais consultados a 16/12/2026 (microsoft/playwright-mcp, firecrawl/firecrawl-mcp-server,
perplexityai/modelcontextprotocol, ComposioHQ/composio).
