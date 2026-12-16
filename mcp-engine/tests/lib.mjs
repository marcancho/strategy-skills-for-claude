// Utilitários de teste: cliente MCP por stdio, sem expor segredos nos registos.
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

export const results = [];
export function record(tool, test, status, detail = '') {
  // Remove qualquer coisa com aspeto de chave antes de registar.
  const safe = String(detail).replace(/(fc-|pplx-|ak_|sk-)[A-Za-z0-9_-]{6,}/g, '$1***').slice(0, 400);
  results.push({ tool, test, status, detail: safe });
  console.log(`[${status}] ${tool} :: ${test}${safe ? ' — ' + safe : ''}`);
}

export async function connect(command, args, env = {}) {
  const transport = new StdioClientTransport({
    command, args,
    env: { ...process.env, ...env },
    stderr: 'pipe',
  });
  let stderr = '';
  transport.stderr?.on('data', (d) => { stderr += d.toString(); });
  const client = new Client({ name: 'goldageing-mcp-tests', version: '1.0.0' });
  await client.connect(transport);
  return { client, close: () => client.close(), stderr: () => stderr };
}

export function textOf(res) {
  return (res?.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('\n');
}

export async function withTimeout(p, ms, label) {
  let t;
  const timeout = new Promise((_, rej) => { t = setTimeout(() => rej(new Error(`timeout ${ms}ms: ${label}`)), ms); });
  try { return await Promise.race([p, timeout]); } finally { clearTimeout(t); }
}
