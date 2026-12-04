#!/usr/bin/env node
// Google Search Console: queries and pages for the last 28 days vs the 28 before, plus URL Inspection of every sitemap
// URL (index status). Needs an OAuth access token with the webmasters.readonly scope, e.g. for a service account you
// added as a user on the property:  gcloud auth print-access-token --impersonate-service-account=SA \
//   --scopes=https://www.googleapis.com/auth/webmasters.readonly
//   GSC_TOKEN=... PROPERTY=sc-domain:example.com SITE=https://example.com node scripts/gsc-report.mjs
//   EXCLUDE='site:|yourbrand typo'   optional regex of queries to leave out (e.g. your own tools' searches)
const tok = process.env.GSC_TOKEN, prop = process.env.PROPERTY, site = (process.env.SITE ?? '').replace(/\/+$/, '');
if (!tok || !prop || !site) { console.error('Set GSC_TOKEN, PROPERTY and SITE'); process.exit(2); }
const h = { authorization: `Bearer ${tok}`, 'content-type': 'application/json' };
const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const q = async (range, dim) => ((await (await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(prop)}/searchAnalytics/query`, { method: 'POST', headers: h, body: JSON.stringify({ ...range, dimensions: [dim], rowLimit: 500 }) })).json()).rows ?? [])
  .filter((r) => !(process.env.EXCLUDE && new RegExp(process.env.EXCLUDE, 'i').test(r.keys[0]))).map((r) => ({ key: r.keys[0], clicks: r.clicks, impressions: r.impressions, position: +r.position.toFixed(1) }));
const cur = { startDate: day(30), endDate: day(2) }, prev = { startDate: day(58), endDate: day(31) };
const sum = (rows) => ({ clicks: rows.reduce((a, r) => a + r.clicks, 0), impressions: rows.reduce((a, r) => a + r.impressions, 0) });
const curQ = await q(cur, 'query'), prevQ = await q(prev, 'query');
const urls = [...(await (await fetch(`${site}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const index = [];
for (const u of urls) {
  const r = await (await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers: h, body: JSON.stringify({ inspectionUrl: u, siteUrl: prop }) })).json();
  const s = r.inspectionResult?.indexStatusResult ?? {};
  index.push({ url: u, verdict: s.verdict, coverage: s.coverageState, lastCrawl: s.lastCrawlTime });
}
console.log(JSON.stringify({ current: { ...cur, ...sum(curQ) }, previous: { ...prev, ...sum(prevQ) }, queries: curQ.slice(0, 50), pages: (await q(cur, 'page')).slice(0, 50), notIndexed: index.filter((i) => i.verdict !== 'PASS'), indexed: index.filter((i) => i.verdict === 'PASS').length, total: index.length }, null, 1));
