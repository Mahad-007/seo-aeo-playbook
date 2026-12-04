# The guidelines

Evidence-rated rules for ranking a site in Google, Bing (and the engines it feeds), Brave, and for being named and cited by
AI answer engines (ChatGPT, Google AI Overviews / AI Mode / Gemini, Perplexity, Copilot, Claude). Researched December
2026 from official documentation, peer-reviewed and vendor studies, and first-hand practitioner reports (Reddit, Hacker
News, dev.to, case write-ups). Every source is listed in [SOURCES.md](SOURCES.md).

**Ratings.** **Strong**: official documentation, or several first-hand reports with data that agree. **Medium**:
official guidance without outcome data, or one detailed first-hand report. **Weak**: anecdote. **Contested**: reports
disagree. Most studies come from companies that sell SEO or AI-visibility tools and show correlation, not cause.

**The one-sentence version:** be crawlable and indexed everywhere, answer one real question per page with something only
you can say, get mentioned by real people on sites engines trust, and measure mention rates instead of chasing tricks.

---

## 1. Be in every index (strong)

AI answers are built on search indexes. Google's AI Overviews and AI Mode use Google's index ("a page must be indexed
and eligible to be shown in Google Search with a snippet"). ChatGPT search uses OpenAI's own crawler plus partner
providers (one small, "directional" study found 87% of its citations matched Bing's top results; a larger one found only
about 8% in Bing's or Google's top 10 for the same prompt, because ChatGPT rewrites questions into several searches).
Copilot is Bing. Claude's web search has used Brave since March 2025, and Anthropic also runs its own Claude-SearchBot.
If you're not indexed, no amount of "AEO" helps.

1. **Server-render every public page** (or generate it statically). Client-only single-page apps are a common reason
   new sites get nothing: one SaaS saw impressions rise within two weeks of moving from a React SPA to static pages.
2. **Every public page returns 200, has one canonical URL, and is in the sitemap** with a real `lastmod`. Redirect
   `http://`, `www.`, trailing-slash and `.html` variants with a 301. Return a real 404 (with `noindex`) for unknown
   URLs. Put `noindex` on account, checkout and other flow pages, and don't also Disallow them in robots.txt (a
   disallowed page can't be crawled, so its `noindex` is never seen).
3. **robots.txt lets the search and answer bots in by name.** Search: `Googlebot`, `Bingbot`, `Applebot`. Answer
   engines: `OAI-SearchBot` (ChatGPT search: "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT
   search answers"), `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`. OpenAI: opted-out sites
   won't appear in ChatGPT search answers, "though can still appear as navigational links"; changes take about 24 hours.
   Training bots (`GPTBot`, `ClaudeBot`, `CCBot`) are a separate choice that doesn't change search visibility.
   `Google-Extended` doesn't affect Google Search or AI Overviews/AI Mode, but it also controls grounding in Gemini
   outside Search, so blocking it can remove you from Gemini app answers. Check your CDN or firewall ("block AI bots"
   toggles, bot-fight modes) doesn't block these bots' published IP ranges: `curl -A` with each user agent should get 200.
4. **Google Search Console**: verify a Domain property, submit the sitemap, read Page indexing weekly. Use "Request
   indexing" only for a page that matters and is stuck, never in bulk; Google's John Mueller recommends focusing on
   normal crawling and indexing.
5. **Bing Webmaster Tools**: import the site from Search Console (auto-verifies, brings the sitemap), check the sitemap
   was actually read, and read its AI Performance report (citations in Copilot and Bing's AI summaries). This also covers
   DuckDuckGo, Yahoo and Ecosia, which use Bing's results.
6. **IndexNow on every change** (Bing recommends it over its own URL Submission API): one POST to `https://api.indexnow.org/indexnow` with the changed URLs reaches Bing,
   Yandex, Seznam, Naver, Yep, the Internet Archive and Amazon. Bing says half of the newly indexed URLs people click in
   its results arrived via IndexNow; it doesn't rank them higher. Google doesn't use IndexNow. A 404 on your key file
   silently breaks it. Setup: generate a key of 8–128 hex characters, serve it as plain text at `/<key>.txt` (check it
   returns 200), use the same host as your sitemap URLs (`www.` vs apex mismatches are rejected). Script:
   [scripts/indexnow-changed.mjs](skills/seo-aeo-playbook/scripts/indexnow-changed.mjs).
7. **Brave Search** runs its own index (and has powered Claude's web search since March 2025). Submit new important
   pages at <https://search.brave.com/submit-url>. It has no user agent of its own: it crawls only what your Googlebot
   rules allow, and it honours `noindex` (robots.txt alone doesn't keep a page out of its index).
8. **Watch coverage, not just traffic.** "Discovered – currently not indexed" usually means Google doesn't see enough
   reason to crawl (weak internal links or authority). "Crawled – currently not indexed" means it read the page and
   chose not to keep it: improve it, make it more distinct, or merge it with an overlapping page.

## 2. Pick queries a young site can win (strong)

9. **Long-tail and exact questions first.** "A brand-new domain has almost no authority, so the only searches you can win
   are the ones where nobody's really competing." Look for results pages where the top results are forum threads, thin
   pages or content from years ago. Head terms come after months of authority.
10. **Comparison and alternatives pages** ("X vs Y for Z", "X alternative") are the most-reported early win for SaaS:
    indexed in days, and one founder's top comparison page brings 800 visits a month. They also get cited by AI
    answers. Write each from a real test, state your bias, and recommend the other option where it fits.
11. **Free tools and calculators** (engineering as marketing) capture long-tail searches well (medium: one detailed
    report went from average position 47 to 10.8 in under two months).
12. **One page per question.** A second page that answers the same question in other words is what Google calls scaled
    content abuse, and two overlapping pages often leave one "Crawled – currently not indexed".
13. **Own your brand name early** with a real site and a page per product: an impostor site with two news links
    outranked a real open-source project within two weeks.

## 3. Content that earns its place (strong on direction)

14. **First-hand, non-commodity content.** Google: content that is "unique, compelling, and useful will likely influence
    your website's presence in generative AI search in the long run more than any of the other suggestions". Your own
    data, tests, photos, prices, timings, screenshots, mistakes. If the page says only what the top five results say,
    don't publish it.
15. **Answer near the top**, plainly, with the number. In Kevin Indig's study of 18,012 ChatGPT citations, 44% came from
    the first 30% of the page (and most from mid-paragraph text, so clarity beats forced formats).
16. **Who, How, Why.** A named author with an author page, how the facts were found, and why the page exists (and that
    you sell one of the options). Both Google and Bing ask for it; Bing deindexed a large AI-written site that had no
    author or company information.
17. **Quotations, statistics and cited sources** in the text. In the peer-reviewed GEO study (KDD 2024) they raised a
    page's share of AI answers by roughly 30–40%, most for lower-ranked sites; keyword stuffing lowered it by about 9%.
18. **Facts in visible text**: prices, specs, limits, dates. Live AI fetchers read the visible page and ignore JSON-LD;
    Microsoft warns that answers hidden in tabs, accordions or PDFs may not be read.
19. **Real freshness.** Update pages when facts change and say so. AI engines cite fresher pages than search does
    (ChatGPT most of all), except Google AI Overviews, which cite slightly older pages than its organic results. Never change a date without changing the content: Google lists that as a sign of
    search-engine-first content.
20. **AI-assisted writing is fine; unreviewed scale is not.** There's no AI-content penalty as such, but heavily AI pages
    are indexed less (40% vs 49%) and get 2–3x fewer impressions, and Bing's 2026 guidelines exclude "large-scale
    content generated without oversight". Check every fact; a human edits.

## 4. Links and mentions (strong that a few real ones matter; volume doesn't)

21. **Brand mentions correlate far more strongly with AI visibility than backlinks.** Across 75,000 brands (Ahrefs,
    correlational), web mentions correlated 0.664 with AI Overview mentions; backlinks 0.218. Be named where engines look: honest "best X" roundups, review sites (G2,
    Capterra), YouTube (the most-cited domain in AI Overviews), Reddit and community answers (non-promotional, as yourself),
    Wikipedia only if you're genuinely notable.
22. **A few authoritative links beat many weak ones.** An impostor site with links from two tech news sites outranked
    a real open-source project within two weeks. Separately, a site with 363 referring domains still had 86 visits a
    month at month six: link count alone does little.
23. **Internal links are the cheapest lever.** New pages got zero impressions until linked from related pages; fixing
    2,200 orphaned pages took crawl coverage from 71% to 94% and lifted them 4.3 positions with no new backlinks. Link
    every new page from 2+ related pages and a hub.
24. **Directories**: useful for early referral traffic and discovery; their ranking effect is contested. Free ones, a
    handful, relevant to your niche.
25. **Never** buy links, swap them, use PBNs, buy expired domains to redirect, post fake reviews, or seed fake mentions.
    Google's spam systems target exactly this, and "inauthentic mentions" are filtered.

## 5. Technical health (medium: a tiebreaker, not a lever)

26. **Core Web Vitals in the good range on phones**: LCP < 2.5 s, INP < 200 ms, CLS < 0.1. Bing lists page load time as a
    ranking factor; Google uses page experience as a light signal.
27. **Structured data** where it matches visible content and earns a rich result: Organization, WebSite, BreadcrumbList,
    Article/BlogPosting, Product/Offer, VideoObject, FAQPage only for real FAQs. It doesn't raise AI citations (a
    controlled test found no significant effect), so don't add it for AI.
28. **ETags or Last-Modified** on pages so crawlers can re-check cheaply.
29. **llms.txt**: optional. Google says it ignores it; in Ahrefs' study 97% of llms.txt files "received zero traffic" in a month. Keep a static
    one if you like; spend no time on it.

## 6. Per-engine notes

See [ENGINES.md](ENGINES.md) for the full table: where each answer engine gets its results, its bot names and robots.txt
tokens, its webmaster tool and reports.

## 7. Measure what matters (medium)

30. **Weekly**: Google and Bing clicks, impressions and positions per page and query; index coverage of every sitemap URL;
    Bing crawl issues; AI bot reads and AI referrals from your server logs
    ([scripts/ai-bots-from-logs.mjs](skills/seo-aeo-playbook/scripts/ai-bots-from-logs.mjs)).
31. **First-party AI reports**: Search Console's Generative AI performance report (AI Overviews and AI Mode clicks and
    impressions) and Bing Webmaster Tools' AI Performance (citations, grounding queries, citation share; no clicks).
32. **Referrals**: GA4's "AI Assistant" channel, plus a regex on the referrer:
    `^https?://([^/]*\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|grok\.com|meta\.ai|you\.com|phind\.com|deepseek\.com)(/|$)`
    and `utm_source=chatgpt.com`. Expect undercounting: app traffic lands in Direct.
33. **Monthly prompt panel**: 10–40 real buyer questions, each run 5–10 times per engine (fewer is noisy), logged out. Record the
    **mention rate** (share of runs naming you), the link rate, and which third-party pages are cited. Never track an
    "AI rank position": the same brand list repeats under 1% of the time and the same order under 0.1%. Comparison
    prompts are the most stable. Template: [templates/prompt-panel.csv](templates/prompt-panel.csv).
34. **Ask buyers**: "How did you hear about us? Which AI tool, and what did you ask?" at signup catches what analytics
    misses (one company counted 14,000+ self-reported ChatGPT signups this way).
35. **Judge pages by signups and sales**, not visits. AI referrals are under 1% of traffic for most sites but convert
    well: in Microsoft Clarity's data (1,277 publisher domains, one month) sign-ups were 1.66% from AI referrals vs
    0.13–0.46% from other channels.

## 8. What to expect (timelines)

- A few new pages get indexed within days.
- Google: usually 2–4 flat months for a new domain, first long-tail traction around months 3–5, compounding over months
  6–12 if quality holds. Competitive head terms take years. Google's John Mueller (Nov 2026): new sites "take time".
- Bing and the engines it feeds can send small traffic within weeks, especially with IndexNow.
- Early spikes (programmatic pages, the "honeymoon") often fade after about six weeks.
- Core updates (several a year) reshuffle rankings; recovering from a hit usually waits for the next one.

## 9. Myths and things that don't work

| Claim | Reality |
|---|---|
| llms.txt gets you cited by AI | Google ignores it; almost nothing fetches it; no measurable effect across 300k domains. |
| Schema markup unlocks AI answers | No significant effect in a controlled test; live AI fetchers ignore JSON-LD. Keep it for rich results. |
| "Chunk" your content for AI | Google: "There's no requirement to break your content into tiny pieces." |
| Track your "AI ranking" | Answers change almost every run. Track mention rates over many runs. |
| Blocking GPTBot/ClaudeBot hurts (or helps) search | They control training, not search visibility. (Google-Extended also controls Gemini grounding outside Search.) |
| Thousands of programmatic or AI pages | Grows for weeks, then declines or gets deindexed; it's what the scaled-content-abuse policy targets. Bing deindexes it too. |
| Domain Rating / Domain Authority | Third-party metrics no search engine uses. |
| Freshen dates to rank | Google names it as search-engine-first behaviour. |
| Buy GEO/AEO "hacks" | Google: optimising for generative AI search "is still SEO". |
| Listicles of yourself forever | They worked in 2025. ChatGPT's listicle citations then fell 30% from Dec 2025 to Jan 2026 (citations overall fell 23%); their share went from 17.2% to 15.5%. Earn third-party lists. |

## 10. Tools

See [TOOLS.md](TOOLS.md): which open-source repos and agent skills are worth using (Lighthouse CI, Unlighthouse, Chrome
DevTools MCP, web-quality-skills, a few marketing skills), which to keep for reference, and which to avoid (unverified
scoring, hosted services that want your Google login, content factories, link schemes).
