#!/usr/bin/env node
// Send only the sitemap URLs whose <lastmod> changed (or that are new) since the last run to IndexNow, which shares them
// with Bing, Yandex, Seznam, Naver, Yep and others. Google doesn't use IndexNow. Optionally also to Bing's URL
// Submission API (set BING_API_KEY). No dependencies; Node 18+.
//
//   SITE=https://example.com INDEXNOW_KEY=<32 hex> node scripts/indexnow-changed.mjs
//   (host https://example.com/<INDEXNOW_KEY>.txt containing the key first)
//   STATE=./.indexnow-state.json   where the last lastmods are kept (default)
//   ALL=1                          send every URL once (first setup)
//   DRY=1                          print, send nothing
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const site = (process.env.SITE ?? '').replace(/\/+$/, '');
const key = process.env.INDEXNOW_KEY;
if (!site || !key) { console.error('Set SITE and INDEXNOW_KEY'); process.exit(2); }
const statePath = process.env.STATE ?? './.indexnow-state.json';
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const now = Object.fromEntries([...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [m[1].replaceAll('&amp;', '&'), m[2] ?? '']));
const before = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : null;
const changed = process.env.ALL || !before ? Object.keys(now) : Object.keys(now).filter((u) => before[u] !== now[u]);
const result = { urls: Object.keys(now).length, changed: changed.length };
if (changed.length && !process.env.DRY) {
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: changed.slice(0, 10000) }) });
  result.indexnow = r.status; // 200 or 202 = accepted
  if (process.env.BING_API_KEY) {
    const b = await fetch(`https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlBatch?apikey=${process.env.BING_API_KEY}`, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ siteUrl: `${site}/`, urlList: changed.slice(0, 100) }) });
    result.bing = b.status;
  }
}
if (!process.env.DRY) writeFileSync(statePath, JSON.stringify(now, null, 1));
console.log(JSON.stringify(result), process.env.DRY ? changed : '');
