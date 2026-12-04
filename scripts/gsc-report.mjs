#!/usr/bin/env node
// Google Search Console: queries and pages for the last 28 days vs the 28 before, plus URL Inspection of every sitemap
// URL (index status). Needs an OAuth access token with the webmasters.readonly scope, e.g. for a service account you
// added as a user on the property:  gcloud auth print-access-token --impersonate-service-account=SA \
//   --scopes=https://www.googleapis.com/auth/webmasters.readonly
//   GSC_TOKEN=... PROPERTY=sc-domain:example.com SITE=https://example.com node scripts/gsc-report.mjs
//   EXCLUDE='site:|yourbrand typo'   optional regex of queries to leave out (e.g. your own tools' searches)
const tok = process.env.GSC_TOKEN, prop = process.env.PROPERTY, site = (process.env.SITE ?? '').replace(/\/+$/, '');
if (!tok || !prop || !site) { console.error('Set GSC_TOKEN, PROPERTY and SITE'); process.exit(2); }
import { readSitemap } from './sitemap.mjs';
const h = { authorization: `Bearer ${tok}`, 'content-type': 'application/json' };
const api = async (url, body) => { const r = await fetch(url, { method: 'POST', headers: h, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) { console.error(`Search Console API ${r.status}: ${j.error?.message ?? JSON.stringify(j).slice(0, 200)}`); process.exit(1); } return j; };
const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const SA = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(prop)}/searchAnalytics/query`;
const q = async (range, dim) => ((await api(SA, { ...range, dimensions: [dim], rowLimit: 500 })).rows ?? [])
  .filter((r) => !(dim === 'query' && process.env.EXCLUDE && new RegExp(process.env.EXCLUDE, 'i').test(r.keys[0]))).map((r) => ({ key: r.keys[0], clicks: r.clicks, impressions: r.impressions, position: +r.position.toFixed(1) }));
// Data lags about two days; both windows are 28 days.
const cur = { startDate: day(29), endDate: day(2) }, prev = { startDate: day(57), endDate: day(30) };
// Totals from a query with no dimension include anonymised queries (the query rows don't). EXCLUDE can't apply to them.
const total = async (range) => { const r = (await api(SA, range)).rows?.[0] ?? { clicks: 0, impressions: 0 }; return { clicks: r.clicks, impressions: r.impressions }; };
const curQ = await q(cur, 'query');
// URL Inspection has a daily quota per property (about 2,000): large sitemaps need MAX or several days.
const urls = (await readSitemap(`${site}/sitemap.xml`)).map((e) => e.loc).slice(0, +(process.env.MAX ?? 2000));
const index = [];
for (const u of urls) {
  const r = await api('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { inspectionUrl: u, siteUrl: prop });
  const s = r.inspectionResult?.indexStatusResult ?? {};
  index.push({ url: u, verdict: s.verdict, coverage: s.coverageState, lastCrawl: s.lastCrawlTime });
}
console.log(JSON.stringify({ current: { ...cur, ...(await total(cur)) }, previous: { ...prev, ...(await total(prev)) }, queries: curQ.slice(0, 50), pages: (await q(cur, 'page')).slice(0, 50), notIndexed: index.filter((i) => i.verdict !== 'PASS'), indexed: index.filter((i) => i.verdict === 'PASS').length, total: index.length }, null, 1));
