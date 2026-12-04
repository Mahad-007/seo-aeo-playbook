// Shared: read a sitemap or sitemap index (follows <sitemap> entries, handles CDATA), returning [{ loc, lastmod }].
export async function readSitemap(url, seen = new Set()) {
  if (seen.has(url)) return []; seen.add(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`sitemap ${url}: HTTP ${res.status}`);
  const xml = (await res.text()).replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1');
  const val = (block, tag) => block.match(new RegExp(`<${tag}>\\s*([^<]+?)\\s*</${tag}>`))?.[1]?.replaceAll('&amp;', '&');
  if (/<sitemapindex[\s>]/.test(xml)) {
    const out = [];
    for (const m of xml.matchAll(/<sitemap>([\s\S]*?)<\/sitemap>/g)) { const loc = val(m[1], 'loc'); if (loc) out.push(...await readSitemap(loc, seen)); }
    return out;
  }
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({ loc: val(m[1], 'loc'), lastmod: val(m[1], 'lastmod') ?? '' })).filter((u) => u.loc);
}
