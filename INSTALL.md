# Install

## Any agent, one command

```bash
npx skills add Mahad-007/seo-aeo-playbook
```

Uses the open [`skills`](https://github.com/vercel-labs/skills) CLI. It asks which agents to install for.

## Claude Code plugin

```
/plugin marketplace add Mahad-007/seo-aeo-playbook
/plugin install seo-aeo-playbook@seo-aeo-playbook
```

## Ask your agent to do it

Paste this into Claude Code, Codex, Cursor or Gemini CLI:

```text
Install the seo-aeo-playbook skill from https://github.com/Mahad-007/seo-aeo-playbook. Follow the repo's AGENTS.md.
```

## By hand

```bash
git clone https://github.com/Mahad-007/seo-aeo-playbook /tmp/seo-aeo
cp -r /tmp/seo-aeo/skills/seo-aeo-playbook ~/.claude/skills/   # or ~/.codex/skills, ~/.cursor/skills, ~/.gemini/skills
```

## ChatGPT, Gemini, Claude.ai (no agent)

Copy [`PROMPT.md`](PROMPT.md) into a chat, a Custom GPT, a Gemini Gem or a Claude Project, then give it your URL.

## Scripts

The scripts live in `skills/seo-aeo-playbook/scripts/`. Node 18+ and nothing else.

**IndexNow** (`indexnow-changed.mjs`): Bing, Yandex, Seznam, Naver, Yep.
1. Make a key: `openssl rand -hex 16`.
2. Serve it as plain text at `https://yoursite.com/<key>.txt` (the file contains just the key). Check it returns 200.
3. Run `SITE=https://yoursite.com INDEXNOW_KEY=<key> node indexnow-changed.mjs` after each deploy, or daily with
   [`templates/indexnow-workflow.yml`](templates/indexnow-workflow.yml). Use the same host your sitemap URLs use.

**Search Console** (`gsc-report.mjs`):
1. In Google Cloud, enable the *Google Search Console API* and create a service account (no key file needed if you can
   impersonate it with `gcloud`).
2. In Search Console → Settings → Users and permissions, add the service account's email as a user.
3. `GSC_TOKEN=$(gcloud auth print-access-token --impersonate-service-account=SA_EMAIL --scopes=https://www.googleapis.com/auth/webmasters.readonly) PROPERTY=sc-domain:yoursite.com SITE=https://yoursite.com node gsc-report.mjs`
   (`PROPERTY` is `sc-domain:yoursite.com` for a Domain property, or the exact URL prefix for a URL-prefix property.)

**Bing Webmaster** (`bing-report.mjs`): Bing Webmaster Tools → Settings (gear) → API access → API Key → Generate. Then
`BING_API_KEY=<key> SITE=https://yoursite.com/ node bing-report.mjs`. Keep the key secret.

**AI bots from logs** (`ai-bots-from-logs.mjs`): pipe in nginx/Apache combined logs or JSON log lines:
`cat /var/log/nginx/access.log | node ai-bots-from-logs.mjs`. On Google Cloud Run:
`gcloud logging read 'resource.type="cloud_run_revision"' --freshness=7d --format=json | jq -c '.[]' | node ai-bots-from-logs.mjs`.
