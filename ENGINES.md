# Engines: where answers come from, and how to be in them

Last verified 2026-12-04. Engines change quickly (provider deals, quotas, citation shares): re-check the linked docs before relying on a detail.

## Search engines

| Engine | Results come from | Webmaster tool | Push changes |
|---|---|---|---|
| Google | Own index | [Search Console](https://search.google.com/search-console) | Sitemap + links. Not IndexNow. "Request indexing" sparingly. |
| Bing | Own index | [Bing Webmaster Tools](https://www.bing.com/webmasters) (import from Search Console) | IndexNow first (Bing's advice); URL Submission API with a per-site daily quota (check `GetUrlSubmissionQuota`) |
| DuckDuckGo | "Largely" Bing, plus its own crawler | none | via Bing |
| Yahoo | Bing | none | via Bing |
| Ecosia | Bing (everywhere), Google (some regions), its own EU index with Qwant (France) | none | via Bing |
| Brave Search | Own index (no Bing since 2023); follows your Googlebot robots rules, no own user agent | none; [submit a URL](https://search.brave.com/submit-url) | URL submission |
| Yandex | Own index | [Yandex Webmaster](https://webmaster.yandex.com) | IndexNow |
| Naver, Seznam, Yep | Own indexes | Naver Search Advisor, Seznam Webmaster | IndexNow |
| Kagi | Licenses Brave, Mojeek, Yandex; buys Google and Bing results | none | via those |

## AI answer engines

| Engine | Where answers come from | Bots (robots.txt tokens) | Reports and controls |
|---|---|---|---|
| Google AI Overviews / AI Mode | Google's Search index, with "query fan-out" into related searches. Only about 38% of citations rank in the top 10 for the original query. | `Googlebot`. `Google-Extended` does not affect AI Overviews or AI Mode. | Search Console: Generative AI performance report; Settings → "Search generative AI" (Include/Exclude). Page level: `nosnippet`, `data-nosnippet`, `max-snippet`. |
| Gemini app | Grounds on Google Search; makes no live page fetch in log tests | `Googlebot`; `Google-Extended` governs grounding outside Search | Referrer `gemini.google.com` only |
| ChatGPT search | OpenAI's own index plus partner search providers; rewrites the question into several searches | `OAI-SearchBot` (search: must be allowed), `ChatGPT-User` (fetches for a user), `GPTBot` (training only) | No webmaster report. Links carry `utm_source=chatgpt.com`. Allow OpenAI's published IP ranges at your CDN. |
| Microsoft Copilot | Bing's index | `Bingbot`; user-time fetches look like Chrome | Bing Webmaster Tools → AI Performance (citations, grounding queries, citation share; no clicks) |
| Perplexity | Own index plus live fetches | `PerplexityBot` (allow it), `Perplexity-User` (generally ignores robots.txt) | None. Referrer `perplexity.ai` |
| Claude | Web search has used Brave since March 2025 (Anthropic subprocessor list); Anthropic also crawls with Claude-SearchBot | `Claude-SearchBot` (search index), `Claude-User` (fetches for a user), `ClaudeBot` (training) | None. Referrer `claude.ai`. Be in Brave. |
| Grok | xAI web search plus X posts | No official crawler doc; spoofs browser user agents in log tests | None |

## Citation sources they favour

Reddit, YouTube, Wikipedia and LinkedIn are among the most-cited domains across engines, but shares swing month to
month (ChatGPT's Reddit citations fell from about 60% to 10% of answers in September 2025, then recovered; Reddit ranks
only #31 in Copilot). Review sites (G2, Capterra) gained in 2026; self-published "best X" lists lost share. The
practical point: be mentioned, honestly, on the third-party pages that engines cite for your category. Your monthly
prompt panel tells you which pages those are.

## Sources

Google AI features: <https://developers.google.com/search/docs/appearance/ai-features> ·
Google AI optimization guide: <https://developers.google.com/search/docs/fundamentals/ai-optimization-guide> ·
Google-Extended: <https://developers.google.com/crawling/docs/google-extended> ·
OpenAI bots: <https://developers.openai.com/api/docs/bots> ·
ChatGPT search: <https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt> ·
Perplexity crawlers: <https://docs.perplexity.ai/docs/resources/perplexity-crawlers> ·
Anthropic crawlers: <https://support.claude.com/en/articles/8896518> ·
Claude and Brave: <https://simonwillison.net/2025/Mar/21/anthropic-use-brave/> ·
Bing AI Performance: <https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/> ·
DuckDuckGo sources: <https://duckduckgo.com/duckduckgo-help-pages/results/sources> ·
Ecosia sources: <https://support.ecosia.org/article/579-search-results-providers> ·
Brave crawler: <https://search.brave.com/help/brave-search-crawler> ·
IndexNow engines: <https://www.indexnow.org/searchengines.json>
