# Tools, repos and agent skills: what to use

Checked 2026-12-04 with `gh api` (stars, last push), skills.sh install counts and npm downloads. **Stars are a weak
signal for 2026 "SEO skill" repos**: several have five-figure stars but a handful of watchers or issues. Verdicts below
weigh watchers, issue activity, maintainer replies, independent tests and downloads above stars.

## Adopt

| Tool | What for | Notes |
|---|---|---|
| [GoogleChrome/lighthouse-ci](https://github.com/GoogleChrome/lighthouse-ci) (7.2K★, 2.8M npm dl/wk) | Lighthouse on every PR with budgets | Example workflow: [templates/lighthouse-ci.yml](templates/lighthouse-ci.yml) |
| [harlan-zw/unlighthouse](https://github.com/harlan-zw/unlighthouse) (5.0K★) | Lighthouse on every page in the sitemap, weekly | Run on a quiet machine; scores vary with CPU load |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (60K★) | Lets an AI agent run `lighthouse_audit` and performance traces live | Official Chrome project |
| [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) (3.2K★; `seo` skill 60K installs) | Agent skills for SEO, Core Web Vitals, performance, accessibility | Measurement-first; tells the agent not to invent ranking factors |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (64K★): **only** `seo-audit`, `ai-seo`, `schema` | Audit checklist, AI-citation structure, JSON-LD | Install one skill at a time. **Skip** `programmatic-seo`, `link-building`, `directory-submissions` from the same pack |
| [google/schema-dts](https://github.com/google/schema-dts) | TypeScript types for JSON-LD, so bad markup fails the build | |
| [JustinBeckwith/linkinator](https://github.com/JustinBeckwith/linkinator) | Broken-link crawl in CI | `npx linkinator https://example.com --recurse` |
| [GoogleChrome/web-vitals](https://github.com/GoogleChrome/web-vitals) | Real-user LCP/INP/CLS | Optional RUM beacon |
| Search Console API via [googleapis](https://github.com/googleapis/google-api-nodejs-client) | Search analytics, URL Inspection (~2,000/day per property) | Call directly; don't hand your Google token to a hosted third party |
| [Bing Webmaster API](https://learn.microsoft.com/en-us/bingwebmaster/getting-access) | Query and page stats, crawl issues, URL submission | REST + API key (Settings → API access). No maintained Node client exists; [scripts/bing-report.mjs](skills/seo-aeo-playbook/scripts/bing-report.mjs) is enough |
| [IndexNow](https://www.indexnow.org/documentation) | Push changed URLs to Bing, Yandex, Seznam, Naver, Yep | One POST; [scripts/indexnow-changed.mjs](skills/seo-aeo-playbook/scripts/indexnow-changed.mjs) |

## Reference only

| Tool | Why not adopt |
|---|---|
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) (34.6K★) | An independent test found the basic technical checks useful, but the content, E-E-A-T and backlink checks failed and the health score misleading. Fine for an occasional spot-check; too heavy for an unattended agent. |
| [AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc) (2.3K★) | Best self-hosted Search Console MCP, but open issues (world-readable token file, unauthenticated SSE). Use stdio and read-only scope if at all. |
| [iannuttall/seo](https://github.com/iannuttall/seo), [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | Some good ideas; rely on hosted services holding your Search Console token, and some skills mass-produce pages. |
| [seo-skills/seo-audit-skill](https://github.com/seo-skills/seo-audit-skill) | Candid local CLI with many rules; little outside evidence yet. |
| [AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt) | The llms.txt proposal; no answer engine uses it. |
| [elmohq/elmo](https://github.com/elmohq/elmo) | Self-hosted AI-visibility tracker; needs paid LLM API keys; overkill for one site. |

## Avoid

| Tool | Why |
|---|---|
| [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) (12K★) | Open false-finding and CSRF/SSRF issues; unsourced "citability" scores; installs with `curl \| bash`. |
| [Ryze-AI-Adgent/open-seo-mcp-claude-skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) | 11K stars but 10 watchers; fronts a paid hosted MCP that holds your Google login. |
| "Free Ahrefs" scraper MCPs (e.g. cnych/seo-mcp) | Scrape a third party's tools: terms-of-service risk, breakage. |
| Any programmatic-SEO, content-factory, backlink or directory-blast skill | What Google's scaled-content-abuse and link-spam policies target. |

## Awesome lists checked

[i365dev/awesome-seo](https://github.com/i365dev/awesome-seo), [serpapi/awesome-seo-tools](https://github.com/serpapi/awesome-seo-tools),
[teles/awesome-seo](https://github.com/teles/awesome-seo),
[amplifying-ai/awesome-generative-engine-optimization](https://github.com/amplifying-ai/awesome-generative-engine-optimization),
[luka2chat/awesome-geo](https://github.com/luka2chat/awesome-geo). They added no strong candidate beyond the tables
above; most GEO entries are paid trackers or papers.
