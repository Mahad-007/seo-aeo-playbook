#!/usr/bin/env node
// Bing Webmaster Tools data without a library: top queries and pages over the last N days, crawl issues, URL quota.
//   BING_API_KEY=<key from Bing Webmaster Tools → Settings → API access> SITE=https://example.com/ node scripts/bing-report.mjs [days=28]
const key = process.env.BING_API_KEY, site = process.env.SITE;
if (!key || !site) { console.error('Set BING_API_KEY and SITE (with trailing slash, as registered in Bing)'); process.exit(2); }
const days = +(process.argv[2] ?? 28), since = Date.now() - days * 864e5;
const call = async (m) => { const r = await fetch(`https://ssl.bing.com/webmaster/api.svc/json/${m}?apikey=${key}&siteUrl=${encodeURIComponent(site)}`); const j = await r.json().catch(() => ({})); if (!r.ok || j.ErrorCode) { console.error(`Bing API ${m}: HTTP ${r.status} ${j.Message ?? ''}`); process.exit(1); } return j.d; };
// Bing returns stats in date buckets, so the N-day cutoff is approximate.
const ms = (s) => +String(s).match(/\d+/)?.[0];
const agg = (rows) => Object.entries((rows ?? []).filter((r) => ms(r.Date) >= since).reduce((a, r) => { const x = (a[r.Query] ??= { impr: 0, clicks: 0, pos: 0 }); x.impr += r.Impressions; x.clicks += r.Clicks; x.pos += r.AvgImpressionPosition * r.Impressions; return a; }, {}))
  .map(([k, v]) => ({ key: k, impressions: v.impr, clicks: v.clicks, position: v.impr ? +(v.pos / v.impr).toFixed(1) : null })).sort((a, b) => b.impressions - a.impressions);
const out = { site, days, queries: agg(await call('GetQueryStats')).slice(0, 50), pages: agg(await call('GetPageStats')).slice(0, 50), crawlIssues: await call('GetCrawlIssues'), quota: await call('GetUrlSubmissionQuota') };
console.log(JSON.stringify(out, null, 1));
