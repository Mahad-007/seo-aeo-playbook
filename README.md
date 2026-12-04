# SEO + AEO playbook

How to get a website found in **Google, Bing, DuckDuckGo, Brave** and named in **ChatGPT, Google AI Overviews / AI
Mode, Gemini, Perplexity, Copilot and Claude**, using rules that have evidence behind them: official documentation,
studies with data, and people reporting what actually worked for their sites. No tricks, no paid tools.

Researched in December 2026 from about 100 web sources (Google and Bing docs, peer-reviewed and vendor studies, Reddit, Hacker News
and dev.to case reports) and a check of the most-starred SEO/GEO repositories and agent skills. Every rule carries an
evidence rating, and every source is listed.

## What's here

| File | What it is |
|---|---|
| [GUIDELINES.md](GUIDELINES.md) | The rules, rated strong / medium / weak / contested, with the numbers behind them |
| [CHECKLIST.md](CHECKLIST.md) | Day one, every new page, weekly, monthly |
| [ENGINES.md](ENGINES.md) | Where each search and AI engine gets its answers, bot names, robots.txt tokens, webmaster tools |
| [TOOLS.md](TOOLS.md) | Which repos and agent skills to use, keep for reference, or avoid (and why) |
| [SOURCES.md](SOURCES.md) | Every source, grouped |
| [scripts/](scripts) | No-dependency Node scripts: IndexNow for changed pages, Bing and Search Console reports, AI bots from server logs |
| [templates/](templates) | robots.txt, a monthly AI prompt panel, Lighthouse CI and daily IndexNow GitHub workflows |
| [skills/seo-aeo-playbook](skills/seo-aeo-playbook/SKILL.md) | A Claude Code skill that audits and improves a site by these rules |

## The short version

1. **Be in every index.** AI answers are built on search indexes: Google's for AI Overviews and Gemini, Bing's for
   Copilot (and partly ChatGPT), Brave's for Claude (since March 2025). Server-render pages, one canonical URL each, a real sitemap, allow
   the search and answer bots in robots.txt, set up Search Console *and* Bing Webmaster Tools, ping IndexNow on changes.
2. **Pick queries a new site can win.** Exact questions and comparisons where today's results are thin, old or forum
   threads. One page per question.
3. **Say something only you can say.** Your data, tests, prices, timings and mistakes, answered near the top, facts in visible text, sources cited.
4. **Get mentioned by real people where engines look.** Brand mentions correlate with AI visibility far more than
   backlinks. Honest roundups, review sites, YouTube, community answers as yourself. Internal links for every new page.
5. **Measure mention rates, not "AI rankings".** Weekly search data and index coverage; monthly a fixed panel of buyer
   questions run several times on each engine.

And the things that don't work: llms.txt, schema "for AI", content chunking, bulk AI pages, bought links, DR/DA chasing,
date-only refreshes. Details and evidence in [GUIDELINES.md](GUIDELINES.md#9-myths-and-things-that-dont-work).

## Use it

**As a person:** read GUIDELINES.md once, then work through CHECKLIST.md.

**With scripts** (Node 18+, no installs):

```bash
# Tell Bing, Yandex, Seznam, Naver and Yep about pages that changed since the last run
SITE=https://example.com INDEXNOW_KEY=<32 hex chars, also served at /<key>.txt> node scripts/indexnow-changed.mjs

# Bing: top queries and pages over 28 days, crawl issues (API key: Bing Webmaster Tools → Settings → API access)
BING_API_KEY=... SITE=https://example.com/ node scripts/bing-report.mjs 28

# Google: 28 days vs the 28 before, plus index status of every sitemap URL
# Token: a service account added as a user on the Search Console property (Search Console API enabled in its project)
GSC_TOKEN=$(gcloud auth print-access-token --impersonate-service-account=SA_EMAIL \
  --scopes=https://www.googleapis.com/auth/webmasters.readonly) \
  PROPERTY=sc-domain:example.com SITE=https://example.com node scripts/gsc-report.mjs

# Which AI bots read your pages, and which AI assistants sent visitors
cat access.log | node scripts/ai-bots-from-logs.mjs
```

For the daily IndexNow workflow, copy both `templates/indexnow-workflow.yml` (to `.github/workflows/`) and
`scripts/indexnow-changed.mjs` into your site's repository, and gitignore `.indexnow-state.json`.

**With Claude Code:** copy `skills/seo-aeo-playbook` into `~/.claude/skills/` and ask for an SEO/AEO audit of your
site. The skill measures first, maps findings to the rules, fixes what it can and reports what only you can do.

## Caveats

Search and AI engines change monthly. Most AI-visibility studies are by companies that sell tracking tools and show
correlation, not cause; the guidelines say so where it matters. If a rule here conflicts with Google's or Bing's own
current guidelines, theirs win. Pull requests with better evidence are welcome.

## License

MIT
