# Checklists

Tick these off in order. Each line links to the rule it comes from in [GUIDELINES.md](GUIDELINES.md).

## Day one (about two hours)

- [ ] Every public page is server-rendered or static, returns 200, and has a self-referencing canonical (rules 1–2).
- [ ] `http://`, `www.`, trailing-slash and `.html` variants 301 to the canonical URL; unknown URLs return 404 + `noindex` (2).
- [ ] `/sitemap.xml` lists every indexable page with a real `lastmod`; robots.txt names it (2).
- [ ] robots.txt lets search and answer bots in (one `User-agent: *` group is enough; named groups escape the `*` rules); decide on training bots separately ([templates/robots.txt](templates/robots.txt)) (3).
- [ ] `curl -A "OAI-SearchBot"`, `-A "PerplexityBot"` and `-A "Bingbot"` on a page all return 200 through your CDN (3).
- [ ] Google Search Console: Domain property verified, sitemap submitted (4).
- [ ] Bing Webmaster Tools: imported from Search Console; sitemap shows as read with the right URL count (5).
- [ ] IndexNow key (8–128 hex chars) served as plain text at `/<key>.txt`, same host as the sitemap URLs; a POST after each deploy ([scripts/indexnow-changed.mjs](skills/seo-aeo-playbook/scripts/indexnow-changed.mjs)) (6).
- [ ] Brave: search `site:yourdomain`; submit the home and money pages at search.brave.com/submit-url (7).
- [ ] Title, description, one H1, author byline and author page, About and Contact with a real company name (16).
- [ ] Lighthouse mobile: SEO ≥ 95, accessibility ≥ 90, LCP < 2.5 s, CLS < 0.1 (26).
- [ ] Analytics with an AI-referrer channel; "How did you hear about us / which AI?" on signup (32, 34).

## Every new page

- [ ] Answers one question nobody on your site already answers (12); the answer is near the top, plainly (15).
- [ ] Contains something only you could say: your data, test, timing, price, screenshot, mistake (14).
- [ ] Facts in visible text; every number checked at its source; quotes and sources cited (17, 18).
- [ ] Linked from 2+ related older pages and a hub (23).
- [ ] In the sitemap; IndexNow pinged; Brave submitted if it matters (6, 7).
- [ ] No date bumps without real changes (19).

## Weekly (30 minutes, or automate it)

- [ ] Google + Bing: clicks, impressions, position per page and query; compare with last week (30).
- [ ] Index coverage of every sitemap URL; fix or improve anything "Crawled – currently not indexed" (8).
- [ ] Bing crawl issues; broken links; Lighthouse on key pages (30).
- [ ] AI bot reads and AI referrals from server logs ([scripts/ai-bots-from-logs.mjs](skills/seo-aeo-playbook/scripts/ai-bots-from-logs.mjs)) (30).
- [ ] Pages at positions 11–30 with impressions: improve them first (more distinct, better internal links).

## Monthly

- [ ] Prompt panel: your buyer questions × 5–10 runs × each engine; record mention rate and cited pages ([templates/prompt-panel.csv](templates/prompt-panel.csv)) (33).
- [ ] Read Bing's AI Performance and Search Console's Generative AI report (31).
- [ ] Make a list of the third-party pages engines cite for your category where you're missing; earn a place honestly (21).
- [ ] Refresh any page whose facts changed (19).

## Never

- [ ] Bulk or templated pages, AI or not (20). Bought, swapped or PBN links (25). Fake reviews or mentions (25).
- [ ] Date-only "refreshes" (19). Chasing DR/DA. Bulk "Request indexing".
