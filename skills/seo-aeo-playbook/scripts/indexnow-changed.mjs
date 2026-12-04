#!/usr/bin/env node
// Send only the sitemap URLs whose <lastmod> changed (or that are new) since the last successful run to IndexNow, which
// shares them with Bing, Yandex, Seznam, Naver, Yep and others. Google doesn't use IndexNow. Optionally also to Bing's
// URL Submission API (set BING_API_KEY; it sends no more than your remaining daily quota). Node 18+, no dependencies.
//
//   SITE=https://example.com INDEXNOW_KEY=<8-128 hex chars> node scripts/indexnow-changed.mjs
//   Serve the key as plain text at https://example.com/<key>.txt first. Follows sitemap index files.
//   STATE=./.indexnow-state.json   last submitted lastmods (default); written only after IndexNow accepts the batch
//   ALL=1   send every URL once (first setup)        DRY=1   print, send nothing
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { readSitemap } from './sitemap.mjs';
const site = (process.env.SITE ?? '').replace(/\/+$/, '');
const key = process.env.INDEXNOW_KEY;
if (!site || !key) { console.error('Set SITE and INDEXNOW_KEY (see the header of this file)'); process.exit(2); }
const host = new URL(site).host;
const statePath = process.env.STATE ?? './.indexnow-state.json';
const entries = await readSitemap(`${site}/sitemap.xml`);
const now = Object.fromEntries(entries.map((e) => [e.loc, e.lastmod]));
const other = entries.filter((e) => new URL(e.loc).host !== host);
if (other.length) console.error(`skipping ${other.length} URLs on another host than ${host} (IndexNow rejects mixed hosts), e.g. ${other[0].loc}`);
const before = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : null;
const changed = Object.keys(now).filter((u) => new URL(u).host === host && (process.env.ALL || !before || before[u] !== now[u]));
const result = { urls: entries.length, changed: changed.length };
if (process.env.DRY || !changed.length) { console.log(JSON.stringify(result), process.env.DRY ? changed : ''); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation: `${site}/${key}.txt`, urlList: changed.slice(0, 10000) }) });
result.indexnow = r.status; // 200 or 202 = accepted; 403 = key file not found/mismatch; 422 = URL/host mismatch
if (process.env.BING_API_KEY) {
  const api = 'https://ssl.bing.com/webmaster/api.svc/json';
  const q = await (await fetch(`${api}/GetUrlSubmissionQuota?apikey=${process.env.BING_API_KEY}&siteUrl=${encodeURIComponent(site + '/')}`)).json().catch(() => ({}));
  const left = q?.d?.DailyQuota ?? 0;
  if (left > 0) { const b = await fetch(`${api}/SubmitUrlBatch?apikey=${process.env.BING_API_KEY}`, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ siteUrl: `${site}/`, urlList: changed.slice(0, left) }) }); result.bing = b.status; }
  else result.bing = 'no quota left today (or bad key)';
}
if (r.status === 200 || r.status === 202) writeFileSync(statePath, JSON.stringify(now, null, 1));
console.log(JSON.stringify(result));
if (r.status !== 200 && r.status !== 202) process.exit(1); // state not saved: the same URLs are retried next run
