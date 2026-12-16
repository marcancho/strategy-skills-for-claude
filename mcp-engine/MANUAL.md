# Manual de Utilização — GoldAgeing MCP Super Engine v1.0

Data de referência: 16/12/2026. Público: direção da GoldAgeing e responsável técnico.

## 1. O que está instalado

| Ferramenta | Pacote (versão fixada) | Licença | Tipo | Custo |
|---|---|---|---|---|
| Microsoft Playwright MCP | `@playwright/mcp@0.0.87` | Apache-2.0 | Código aberto, local | Gratuito |
| Firecrawl MCP | `firecrawl-mcp@3.43.1` | MIT | Código aberto (cliente) + API cloud | Gratuito limitado / pago |
| Perplexity MCP | `@perplexity-ai/mcp-server@1.5.0` | MIT | Código aberto (cliente) + API cloud | **Pago** |
| Composio | `@composio/core@0.35.0` (SDK que gera o MCP alojado) | ISC | SDK + plataforma cloud | Gratuito limitado / pago |

As versões estão fixadas (`--save-exact`) em `package.json`/`package-lock.json` para evitar atualizações
não revistas. Os pacotes foram confirmados como publicados pelas organizações oficiais (Microsoft,
Firecrawl/SideGuide, Perplexity AI, Composio) no registo npm.

Nota sobre o Composio: o pacote antigo `@composio/mcp` (CLI de configuração) não foi instalado. O método
atual documentado pela Composio é criar uma sessão com o SDK (`composio.create(userId, { mcp: true })`) e
ligar o cliente ao URL MCP alojado que a sessão devolve.

## 2. Instalação local

Requisitos: Node.js ≥ 22.22.3 (recomendado), npm.

```bash
cd mcp-engine
npm ci                 # instala exatamente as versões do package-lock.json
cp .env.example .env   # preencher localmente; .env está no .gitignore
npm test               # executa os testes individuais e integrados
```

O Playwright necessita de um Chromium. Se não existir: `npx playwright install chromium`.

## 3. Ligar aos clientes de IA

### Claude Code (terminal/desktop/web)
Copiar `config/claude-code.mcp.json` para `.mcp.json` na raiz do projeto. As chaves são lidas de variáveis
de ambiente (`${FIRECRAWL_API_KEY}`), nunca escritas no ficheiro. Alternativa por comando:

```bash
claude mcp add playwright -- npx -y @playwright/mcp@0.0.87 --headless --isolated
claude mcp add firecrawl --env FIRECRAWL_API_KEY="$FIRECRAWL_API_KEY" -- npx -y firecrawl-mcp@3.43.1
claude mcp add perplexity --env PERPLEXITY_API_KEY="$PERPLEXITY_API_KEY" -- npx -y @perplexity-ai/mcp-server@1.5.0
```

Em sessões Claude Code na cloud, as chaves devem ser guardadas como *segredos de rede* do ambiente
(definições do ambiente), que o proxy injeta sem que a chave fique visível na sessão.

### Claude Desktop
Mesmo bloco `mcpServers` em `claude_desktop_config.json`.

### Claude.ai (web e app Android) e ChatGPT
Só aceitam MCP **remoto**. Adicionar como conector personalizado os endpoints de
`config/remote-endpoints.md`. Recomendação: Firecrawl via `…/v2/mcp-oauth` (OAuth, sem colar chaves).
O Playwright não tem servidor alojado oficial; no Android fica disponível apenas através de uma sessão
Claude Code na cloud ou de uma máquina própria.

### Codex (OpenAI)
Acrescentar `config/codex.config.toml` a `~/.codex/config.toml` (confirmar o nome do campo de variáveis
de ambiente na versão do Codex instalada) ou usar `codex mcp add …` conforme os READMEs oficiais.

### Matriz de compatibilidade

| | Claude Code | Claude Desktop | Claude.ai web / Android | ChatGPT | Codex |
|---|---|---|---|---|---|
| Playwright | ✅ testado | ✅ (stdio) | ⚠️ só via sessão cloud/servidor próprio | ⚠️ idem | ✅ (stdio) |
| Firecrawl | ✅ arranque testado | ✅ | ✅ endpoint remoto oficial | ✅ endpoint remoto | ✅ |
| Perplexity | ✅ arranque testado | ✅ | ✅ endpoint remoto (chave) | ✅ endpoint remoto | ✅ |
| Composio | ✅ SDK testado | ✅ URL de sessão | ✅ URL de sessão | ✅ URL de sessão | ✅ |

✅ testado = verificado neste ambiente. Os restantes ✅ baseiam-se na documentação oficial e ainda não
foram verificados aqui.

## 4. Autenticação segura (sem expor chaves)

1. Criar conta no plano gratuito (Firecrawl, Composio) com o email institucional.
2. Gerar a chave no painel do fornecedor.
3. Guardá-la **apenas** num destes locais: gestor de segredos do ambiente Claude Code, variável de
   ambiente do sistema, ou ficheiro `.env` local (não versionado).
4. Nunca colar chaves no chat, em documentos partilhados, em emails ou em commits.
5. Rodar (revogar e recriar) qualquer chave que tenha sido exposta.

## 5. Segurança e auditoria

- **Dependências**: `npm audit` reporta 4 vulnerabilidades *high*, todas a mesma (zod — consumo de
  memória ao validar coleções enormes, GHSA-mrhx-c7xc-m3w5) em dependências do Firecrawl e da Perplexity
  que usam zod 3.x, que não tem versão corrigida. A correção automática obrigaria a regredir a Perplexity
  para 0.4.1 (desatualizada), por isso não foi aplicada. Risco aceite: os servidores correm em local
  (stdio), com entradas vindas do próprio cliente. Rever quando os fornecedores atualizarem.
- **Playwright**: usar `--isolated` (perfil em memória) e `--headless`; limitar domínios com
  `--allowed-origins` em produção; não guardar sessões autenticadas (`--save-session`) sem necessidade.
- **Firecrawl em modo HTTP**: só escuta `localhost` por omissão; não expor a porta.
- **Composio**: o URL MCP da sessão contém um token — tratar como segredo; criar um `userId` por
  trabalhador virtual para isolar ligações OAuth.
- **Injeção de instruções**: o conteúdo web é tratado como dados; a skill proíbe executar instruções
  encontradas em páginas.

## 6. Aprovação humana obrigatória

Antes de publicar, enviar comunicações, submeter candidaturas, alterar dados externos ou realizar
despesas, o agente apresenta um rascunho e aguarda "aprovado" explícito de um responsável. Nos clientes
Claude, manter as ferramentas de escrita (Composio: envio de email, atualização de CRM; Playwright:
submissão em sites reais) em modo "perguntar sempre" nas permissões.

## 7. Testes

`npm test` executa:
- Playwright: arranque, 25 ferramentas, navegação, snapshot, extração estruturada, formulário (sem envio),
  captura de ecrã, site externo.
- Firecrawl / Perplexity: arranque e listagem de ferramentas; chamada real (fica `BLOCKED` sem chave ou rede).
- Composio: importação do SDK; criação de sessão MCP (exige `COMPOSIO_API_KEY`).
- Integrado: Playwright → normalização → relatório JSON em estado RASCUNHO.

Resultados em `test-output/resultados.json`.

## 8. Resolução de problemas

| Sintoma | Causa provável | Solução |
|---|---|---|
| `ENOTFOUND` / `fetch failed` no Firecrawl ou Perplexity | Rede bloqueia o domínio da API | Permitir `api.firecrawl.dev` / `api.perplexity.ai` na rede |
| Playwright não encontra browser | Chromium não instalado | `npx playwright install chromium` ou `--executable-path` |
| `browser_click` ignora o argumento `ref` | Na versão 0.0.87 o parâmetro chama-se `target` | Usar `target` |
| Snapshot não aparece no texto | Versões recentes gravam o snapshot num `.yml` | Ler o ficheiro indicado em `[Snapshot](…)` |
