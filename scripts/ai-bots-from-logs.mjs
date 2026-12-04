#!/usr/bin/env node
// Count search/AI bot reads and AI-assistant referrals in access logs. Reads combined-format lines (nginx/Apache) or
// JSON lines with userAgent/requestUrl/referer fields (e.g. `gcloud logging read ... --format=json` flattened) from stdin.
//   cat access.log | node scripts/ai-bots-from-logs.mjs
// Notes: Copilot and Grok fetch with browser user agents, and Gemini doesn't fetch live, so logs undercount them.
// User agents aren't verified against the bots' published IP ranges, so spoofed bots are counted too.
import { createInterface } from 'node:readline';
const BOTS = /(OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|Claude-SearchBot|Claude-User|ClaudeBot|bingbot|Googlebot|Applebot|meta-externalagent|meta-webindexer|DuckAssistBot|Amazonbot|YandexBot|CCBot|MistralAI-User|ExaSearchBot)/i;
const REF = /^https?:\/\/(?:[^/]*\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|grok\.com|meta\.ai|you\.com|phind\.com|deepseek\.com)(?:[/:?#]|$)/i;
if (process.stdin.isTTY) { console.error('Pipe access-log lines in: cat access.log | node scripts/ai-bots-from-logs.mjs'); process.exit(2); }
const bots = {}, refs = {};
for await (const line of createInterface({ input: process.stdin })) {
  let ua = '', ref = '', url = '';
  if (line.trim().startsWith('{')) { try { const j = JSON.parse(line); const r = j.httpRequest ?? j; ua = r.userAgent ?? ''; ref = r.referer ?? ''; url = r.requestUrl ?? r.path ?? ''; } catch { continue; } }
  else { const m = line.match(/"(?:GET|HEAD|POST) (\S+)[^"]*" \d+ \S+ "([^"]*)" "([^"]*)"/); if (!m) continue; [, url, ref, ua] = m; }
  const path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  const b = ua.match(BOTS)?.[1];
  if (b) { (bots[b] ??= { hits: 0, pages: {} }).hits++; bots[b].pages[path] = (bots[b].pages[path] ?? 0) + 1; continue; }
  const r = ref.match(REF)?.[1] ?? (url.includes('utm_source=chatgpt.com') ? 'chatgpt.com (utm)' : null);
  if (r) (refs[r] ??= {})[path] = (refs[r][path] ?? 0) + 1;
}
for (const v of Object.values(bots)) v.pages = Object.fromEntries(Object.entries(v.pages).sort((a, b) => b[1] - a[1]).slice(0, 10));
console.log(JSON.stringify({ bots, aiReferrals: refs }, null, 1));
