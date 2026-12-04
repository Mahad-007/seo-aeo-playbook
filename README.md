<p align="center">
  <img src="assets/banner.png" alt="seo-aeo-playbook: rank in Google, get cited by ChatGPT. An evidence-rated SEO + AEO playbook and agent skill." width="860">
</p>

<p align="center">
  <strong>Get found in Google, Bing and Brave. Get named by ChatGPT, Perplexity, Gemini, Copilot and Claude.</strong><br>
  Every rule rated by evidence. No tricks, no paid tools.
</p>

<p align="center">
  <a href="https://github.com/Mahad-007/seo-aeo-playbook/stargazers"><img src="https://img.shields.io/github/stars/Mahad-007/seo-aeo-playbook?style=flat-square&color=1a7f37" alt="Stars"></a>
  <a href="https://github.com/Mahad-007/seo-aeo-playbook/actions/workflows/test.yml"><img src="https://img.shields.io/github/actions/workflow/status/Mahad-007/seo-aeo-playbook/test.yml?style=flat-square&label=tests" alt="Tests"></a>
  <a href="SOURCES.md"><img src="https://img.shields.io/badge/sources-160%2B-0a66c2?style=flat-square" alt="160+ sources"></a>
  <a href="INSTALL.md"><img src="https://img.shields.io/badge/works_with-Claude_Code_·_Codex_·_Cursor_·_Gemini_·_ChatGPT-1d2226?style=flat-square" alt="Works with"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT"></a>
</p>

<p align="center">
  <a href="#install">Install</a> · <a href="#myth-vs-evidence">Myth vs evidence</a> · <a href="#what-you-get">What you get</a> · <a href="#the-scripts">Scripts</a> · <a href="GUIDELINES.md">The guidelines</a> · <a href="#contributing">Contribute</a>
</p>

---

Most SEO advice in 2026 is either ten years old or a pitch for an "AI visibility" tool. Add llms.txt. Add schema so
ChatGPT cites you. Publish a thousand AI pages. Track your "AI ranking". The data says none of that works.

**seo-aeo-playbook** is what does: 35 rules built from Google's and Bing's own documentation, large studies, and people
on Reddit, Hacker News and dev.to reporting what actually moved their sites. Every rule is rated **strong**, **medium**,
**weak** or **contested**, and all 160+ sources are listed. Use it as a guide, a checklist, or an
[Agent Skill](https://agentskills.io) that audits your site and fixes what it can.

## Install

```bash
npx skills add Mahad-007/seo-aeo-playbook
```

Or in Claude Code: `/plugin marketplace add Mahad-007/seo-aeo-playbook`, then `/plugin install seo-aeo-playbook@seo-aeo-playbook`.

Or just tell your agent:

```text
Install the seo-aeo-playbook skill from https://github.com/Mahad-007/seo-aeo-playbook. Follow the repo's AGENTS.md.
```

**No agent?** Paste [`PROMPT.md`](PROMPT.md) into ChatGPT, Gemini or Claude.ai, or read [GUIDELINES.md](GUIDELINES.md)
and work through [CHECKLIST.md](CHECKLIST.md). More options in [INSTALL.md](INSTALL.md).

## Use

Ask in your own words:

> audit the SEO and AI visibility of https://mysite.com

> why is this page "Crawled – currently not indexed"?

> how do I get my SaaS mentioned when people ask ChatGPT for the best tools?

> set up Bing Webmaster Tools and IndexNow for this site

## Myth vs evidence

| What you'll hear | What the evidence says | Rating |
|---|---|---|
| Add an llms.txt so AI can read you | Google ignores it; 97% of llms.txt files "received zero traffic" in a month; no effect across 300k domains | Strong |
| Add schema markup to get cited by AI | No significant change in a controlled test; live AI fetchers read visible text, not JSON-LD. Keep schema for rich results | Medium |
| Publish lots of AI pages fast | Heavily AI pages are indexed less (40% vs 49%) and get 2–3x fewer impressions; programmatic spikes fade after about six weeks | Strong |
| Backlinks are what AI engines reward | Across 75k brands, web **mentions** correlate 0.664 with AI Overview mentions; backlinks 0.218 | Medium |
| Track your position in ChatGPT | The same list of brands repeats under 1% of the time. Track **mention rate** over many runs | Strong |
| SEO is dead, AI answers replaced it | AI Overviews and AI Mode retrieve from Google's index, Copilot from Bing's, Claude's web search from Brave's. Indexing comes first | Strong |
| Blocking GPTBot hurts your search ranking | Training bots and search bots are separate. ChatGPT search depends on `OAI-SearchBot` | Strong |

Full reasoning, numbers and sources in [GUIDELINES.md](GUIDELINES.md#9-myths-and-things-that-dont-work).

## What you get

**The playbook, in five moves:**

1. **Be in every index.** Server-rendered pages, one canonical URL each, a real sitemap, search and answer bots
   allowed, Search Console *and* Bing Webmaster Tools, IndexNow on every change, Brave submission.
2. **Pick queries a young site can win.** Exact questions and comparisons where today's results are thin, old or forum
   threads. One page per question.
3. **Say something only you can say.** Your data, tests, prices and mistakes, near the top, facts in visible text,
   sources cited.
4. **Get mentioned by real people where engines look.** Roundups, review sites, YouTube, community answers as yourself,
   and internal links to every new page.
5. **Measure mention rates, not "AI rankings".** Weekly search data and index coverage; a monthly panel of real buyer
   prompts on each engine.

**The skill,** when your agent runs it, measures first (Search Console, Bing, `site:` checks, server logs, Lighthouse),
maps every finding to a rule, fixes what's in reach, tells the engines about the changes, and reports what it couldn't
verify and what only you can do. It won't create pages in bulk, buy links, or sell you llms.txt and schema as AI levers.

| File | What it is |
|---|---|
| [GUIDELINES.md](GUIDELINES.md) | 35 rules with evidence ratings and numbers |
| [CHECKLIST.md](CHECKLIST.md) | Day one, every new page, weekly, monthly |
| [ENGINES.md](ENGINES.md) | Where each search and AI engine gets its answers, bot names, robots.txt tokens, webmaster tools |
| [TOOLS.md](TOOLS.md) | Repos and agent skills to adopt, keep for reference, or avoid, and why |
| [SOURCES.md](SOURCES.md) | 160+ sources: official docs, studies, practitioner reports |
| [`SKILL.md`](skills/seo-aeo-playbook/SKILL.md) | The workflow the agent follows |
| [`PROMPT.md`](PROMPT.md) | The audit as one paste-in prompt |
| [templates/](templates) | robots.txt, a monthly AI prompt panel, Lighthouse CI and IndexNow GitHub workflows |

## The scripts

Node 18+, zero dependencies, each documented at the top. They work on their own, no agent needed.

```bash
cd skills/seo-aeo-playbook/scripts

# Tell Bing, Yandex, Seznam, Naver and Yep about pages that changed since the last run
SITE=https://example.com INDEXNOW_KEY=<key served at /<key>.txt> node indexnow-changed.mjs

# Google: last 28 days vs the 28 before, plus the index status of every sitemap URL
GSC_TOKEN=... PROPERTY=sc-domain:example.com SITE=https://example.com node gsc-report.mjs

# Bing: top queries and pages, crawl issues, submission quota
BING_API_KEY=... SITE=https://example.com/ node bing-report.mjs

# Which AI bots read your pages, and which AI assistants sent visitors
cat access.log | node ai-bots-from-logs.mjs
```

Example output of the last one:

```json
{
  "bots": {
    "OAI-SearchBot": { "hits": 12, "pages": { "/robots.txt": 9, "/": 3 } },
    "PerplexityBot": { "hits": 35, "pages": { "/": 7, "/pricing": 4 } }
  },
  "aiReferrals": { "chatgpt.com": { "/blog/how-to": 1 } }
}
```

Setup for each (IndexNow key, Search Console service account, Bing API key) is in [INSTALL.md](INSTALL.md#scripts).

## FAQ

**Is AEO/GEO different from SEO?** Mostly not. Google says optimising for its AI features "is still SEO", and every AI
engine retrieves from a search index first. What's different: brand mentions matter more, freshness matters more
(except in AI Overviews), and you measure with mention rates instead of positions.

**How long until it works?** A few pages get indexed within days. A new domain usually sees 2–4 flat months on Google,
first long-tail traction around months 3–5, and compounding after that. Bing and the engines it feeds can send traffic
within weeks.

**Will the skill change my site?** Only if you let it. It measures first and explains each change. It never creates
pages in bulk, buys links or posts anywhere for you.

**How current is it?** Researched December 2026. Engines change monthly, so every time-sensitive claim carries its date
and source. [Flagging an outdated claim](https://github.com/Mahad-007/seo-aeo-playbook/issues/new?template=outdated.yml)
is the most useful contribution.

## Contributing

The playbook is only as good as its evidence. The easiest ways to help:

- [Share a result](https://github.com/Mahad-007/seo-aeo-playbook/issues/new?template=evidence.yml): something that moved (or didn't move) your site, with numbers
- [Flag an outdated claim](https://github.com/Mahad-007/seo-aeo-playbook/issues/new?template=outdated.yml) with a newer, dated source
- Add an engine to ENGINES.md, a script, or a translation

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Star history

<a href="https://star-history.com/#Mahad-007/seo-aeo-playbook&Date">
  <img src="https://api.star-history.com/svg?repos=Mahad-007/seo-aeo-playbook&type=Date" alt="Star history" width="600">
</a>

## Author

Built by [Mahad](https://github.com/Mahad-007) while doing the SEO and AEO for his own product,
[Launch Videos](https://launchvideos.app): launch videos built from your real product. Its weekly and monthly checks
run on these rules.

If this saved you from buying another "AI visibility" tool, a ⭐ helps other people find it.

MIT licensed.
