// GoldAgeing MCP Super Engine — testes individuais e integrados.
// Executar: npm test   (as chaves, se existirem, são lidas do ambiente e nunca impressas)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connect, record, results, textOf, withTimeout } from './lib.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const bin = (n) => path.join(here, '..', 'node_modules', '.bin', n);
const outDir = path.join(here, '..', 'test-output');
fs.mkdirSync(outDir, { recursive: true });

// ---------- servidor local com a página de teste ----------
const fixture = fs.readFileSync(path.join(here, 'fixtures', 'fundos-mock.html'));
const server = http.createServer((_, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(fixture); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const localUrl = `http://127.0.0.1:${server.address().port}/`;

const chromium = process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium';
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy || '';

const extracted = {};

// Versões recentes do Playwright MCP gravam o snapshot num ficheiro .yml e devolvem a ligação.
function snapshotOf(res) {
  const t = textOf(res);
  const m = t.match(/\[Snapshot\]\(([^)]+\.yml)\)/);
  if (!m) return t;
  const f = path.isAbsolute(m[1]) ? m[1] : path.resolve(process.cwd(), m[1]);
  return t + '\n' + (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : fs.existsSync(path.join(outDir, path.basename(f))) ? fs.readFileSync(path.join(outDir, path.basename(f)), 'utf8') : '');
}

// ---------- 1. Playwright MCP ----------
async function testPlaywright() {
  const T = 'Playwright MCP';
  const args = ['--headless', '--isolated', '--browser', 'chromium', '--output-dir', outDir];
  if (fs.existsSync(chromium)) args.push('--executable-path', chromium);
  if (proxy) args.push('--proxy-server', proxy, '--proxy-bypass', '127.0.0.1,localhost', '--ignore-https-errors');
  let s;
  try {
    s = await withTimeout(connect(bin('playwright-mcp'), args), 30000, 'arranque');
    const { tools } = await s.client.listTools();
    record(T, 'arranque + listagem de ferramentas', 'PASS', `${tools.length} ferramentas (${tools.slice(0, 6).map((t) => t.name).join(', ')}, …)`);

    const nav = await withTimeout(s.client.callTool({ name: 'browser_navigate', arguments: { url: localUrl } }), 45000, 'navigate local');
    const navText = snapshotOf(nav);
    const ok = navText.includes('TESTE-01-2027');
    record(T, 'navegação + snapshot (página local)', ok ? 'PASS' : 'FAIL', ok ? 'tabela de avisos lida no snapshot de acessibilidade' : navText.slice(0, 300));

    const ev = await s.client.callTool({ name: 'browser_evaluate', arguments: { function: "() => [...document.querySelectorAll('#avisos tr')].slice(1).map(r => [...r.cells].map(c => c.textContent))" } });
    const evText = textOf(ev);
    const rows = evText.match(/TESTE-\d{2}-2027/g) || [];
    extracted.avisos = rows;
    record(T, 'extração estruturada (browser_evaluate)', rows.length === 2 ? 'PASS' : 'FAIL', `avisos extraídos: ${rows.join(', ')}`);

    // Interação: preencher e validar formulário (sem envio externo).
    const snap = snapshotOf(await s.client.callTool({ name: 'browser_snapshot', arguments: {} }));
    const refInput = snap.match(/textbox "Nome"[^\n]*\[ref=(e\d+)\]/)?.[1];
    const refBtn = snap.match(/button "Validar"[^\n]*\[ref=(e\d+)\]/)?.[1];
    if (refInput && refBtn) {
      await s.client.callTool({ name: 'browser_type', arguments: { element: 'Nome', target: refInput, text: 'Teste GoldAgeing' } });
      await s.client.callTool({ name: 'browser_click', arguments: { element: 'Validar', target: refBtn } });
      const clk = textOf(await s.client.callTool({ name: 'browser_evaluate', arguments: { function: "() => document.querySelector('#ok').textContent + ' | ' + document.querySelector('input[name=nome]').value" } }));
      record(T, 'interação com formulário (type + click)', clk.includes('Formulário validado') && clk.includes('Teste GoldAgeing') ? 'PASS' : 'FAIL', clk.includes('Formulário validado') ? 'campo preenchido e validado localmente, nada enviado' : clk.slice(0, 300));
    } else {
      record(T, 'interação com formulário (type + click)', 'FAIL', 'refs não encontradas no snapshot');
    }

    const shot = await s.client.callTool({ name: 'browser_take_screenshot', arguments: { filename: path.join(outDir, 'playwright-local.png') } });
    const hasImg = (shot.content || []).some((c) => c.type === 'image') || fs.existsSync(path.join(outDir, 'playwright-local.png'));
    record(T, 'captura de ecrã', hasImg ? 'PASS' : 'FAIL', 'test-output/playwright-local.png');

    // Site externo real (domínio permitido pela rede deste ambiente).
    try {
      const ext = snapshotOf(await withTimeout(s.client.callTool({ name: 'browser_navigate', arguments: { url: 'https://github.com/microsoft/playwright-mcp' } }), 45000, 'navigate externo'));
      const okExt = /playwright-mcp/i.test(ext) && !/ERR_|net::/i.test(ext.slice(0, 500));
      record(T, 'navegação em site externo (github.com)', okExt ? 'PASS' : 'FAIL', okExt ? 'página pública carregada através do proxy' : ext.slice(0, 300));
    } catch (e) { record(T, 'navegação em site externo (github.com)', 'FAIL', e.message); }
  } catch (e) {
    record(T, 'execução', 'FAIL', e.message + (s ? ' | ' + s.stderr().slice(-300) : ''));
  } finally { await s?.close().catch(() => {}); }
}

// ---------- 2. Firecrawl MCP ----------
async function testFirecrawl() {
  const T = 'Firecrawl MCP';
  const hasKey = !!process.env.FIRECRAWL_API_KEY;
  let s;
  try {
    s = await withTimeout(connect(bin('firecrawl-mcp'), []), 30000, 'arranque');
    const { tools } = await s.client.listTools();
    record(T, `arranque + listagem (${hasKey ? 'com chave' : 'sem chave'})`, 'PASS', `${tools.length} ferramentas (${tools.map((t) => t.name).slice(0, 8).join(', ')}, …)`);
    try {
      const r = await withTimeout(s.client.callTool({ name: 'firecrawl_scrape', arguments: { url: 'https://example.com', formats: ['markdown'] } }), 60000, 'scrape');
      const t = textOf(r);
      const ok = !r.isError && /Example Domain/i.test(t);
      record(T, 'chamada real firecrawl_scrape', ok ? 'PASS' : 'BLOCKED', ok ? 'conteúdo obtido' : t.slice(0, 250));
    } catch (e) { record(T, 'chamada real firecrawl_scrape', 'BLOCKED', e.message); }
  } catch (e) {
    record(T, 'execução', 'FAIL', e.message + (s ? ' | ' + s.stderr().slice(-300) : ''));
  } finally { await s?.close().catch(() => {}); }
}

// ---------- 3. Perplexity MCP ----------
async function testPerplexity() {
  const T = 'Perplexity MCP';
  const hasKey = !!process.env.PERPLEXITY_API_KEY;
  // Sem chave real, usa-se um valor fictício apenas para validar arranque e esquemas (sem custo).
  const env = hasKey ? {} : { PERPLEXITY_API_KEY: 'dummy-not-a-real-key' };
  let s;
  try {
    s = await withTimeout(connect(bin('perplexity-mcp'), [], env), 30000, 'arranque');
    const { tools } = await s.client.listTools();
    record(T, `arranque + listagem (${hasKey ? 'com chave' : 'chave fictícia'})`, 'PASS', `${tools.length} ferramentas (${tools.map((t) => t.name).join(', ')})`);
    if (!hasKey) {
      // Uma única chamada de pesquisa: com chave fictícia não há custo; confirma o caminho de erro.
      try {
        const r = await withTimeout(s.client.callTool({ name: 'perplexity_search', arguments: { query: 'Silver Economy Portugal' } }), 30000, 'search');
        record(T, 'chamada real perplexity_search', 'BLOCKED', textOf(r).slice(0, 250));
      } catch (e) { record(T, 'chamada real perplexity_search', 'BLOCKED', e.message); }
    } else {
      record(T, 'chamada real perplexity_search', 'SKIPPED', 'API paga: só executar com autorização explícita (PPLX_ALLOW_PAID=1)');
      if (process.env.PPLX_ALLOW_PAID === '1') {
        const r = await s.client.callTool({ name: 'perplexity_search', arguments: { query: 'Silver Economy Portugal 2026', max_results: 3 } });
        record(T, 'chamada real perplexity_search (autorizada)', r.isError ? 'FAIL' : 'PASS', textOf(r).slice(0, 250));
      }
    }
  } catch (e) {
    record(T, 'execução', 'FAIL', e.message + (s ? ' | ' + s.stderr().slice(-300) : ''));
  } finally { await s?.close().catch(() => {}); }
}

// ---------- 4. Composio (SDK + MCP alojado) ----------
async function testComposio() {
  const T = 'Composio';
  try {
    const mod = await import('@composio/core');
    record(T, 'importação do SDK @composio/core', mod.Composio ? 'PASS' : 'FAIL', `exports: ${Object.keys(mod).slice(0, 6).join(', ')}, …`);
    if (!process.env.COMPOSIO_API_KEY) {
      record(T, 'sessão + endpoint MCP alojado', 'BLOCKED', 'COMPOSIO_API_KEY não configurada (pedido seguro pendente)');
      return;
    }
    const composio = new mod.Composio({ apiKey: process.env.COMPOSIO_API_KEY });
    const session = await withTimeout(composio.create('goldageing-test-user', { mcp: true }), 30000, 'sessão');
    record(T, 'sessão + endpoint MCP alojado', session?.mcp?.url ? 'PASS' : 'FAIL', session?.mcp?.url ? 'URL MCP gerado (não registado por conter token)' : JSON.stringify(Object.keys(session || {})));
  } catch (e) {
    record(T, 'sessão + endpoint MCP alojado', 'BLOCKED', e.message);
  }
}

// ---------- 5. Teste integrado ----------
function testIntegrated() {
  const T = 'Integrado';
  // Fluxo: Playwright extrai avisos -> normalização -> relatório para revisão humana (sem publicação).
  const avisos = extracted.avisos || [];
  const report = {
    gerado_em: new Date().toISOString(),
    fonte: 'página de teste local (dados fictícios)',
    avisos,
    enriquecimento: {
      firecrawl: process.env.FIRECRAWL_API_KEY ? 'disponível' : 'pendente de chave',
      perplexity: process.env.PERPLEXITY_API_KEY ? 'disponível (pago, requer autorização)' : 'pendente de chave',
      composio: process.env.COMPOSIO_API_KEY ? 'disponível' : 'pendente de chave',
    },
    estado: 'RASCUNHO — requer aprovação humana antes de qualquer envio ou publicação',
  };
  fs.writeFileSync(path.join(outDir, 'relatorio-integrado.json'), JSON.stringify(report, null, 2));
  record(T, 'Playwright → normalização → relatório com aprovação humana', avisos.length === 2 ? 'PASS' : 'FAIL', 'test-output/relatorio-integrado.json');
}

await testPlaywright();
await testFirecrawl();
await testPerplexity();
await testComposio();
testIntegrated();
server.close();

fs.writeFileSync(path.join(outDir, 'resultados.json'), JSON.stringify({ data: new Date().toISOString(), results }, null, 2));
const c = results.reduce((a, r) => ((a[r.status] = (a[r.status] || 0) + 1), a), {});
console.log('\nResumo:', JSON.stringify(c));
process.exit(results.some((r) => r.status === 'FAIL') ? 1 : 0);
