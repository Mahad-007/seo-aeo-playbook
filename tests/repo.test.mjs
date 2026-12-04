import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { DOCS } from './sync.mjs';

const S = 'skills/seo-aeo-playbook';

test('skill references are identical to the root guidelines (run npm run sync)', () => {
  for (const d of DOCS) assert.equal(readFileSync(`${S}/references/${d}`, 'utf8'), readFileSync(d, 'utf8'), d);
});

test('SKILL.md has the frontmatter agents need', () => {
  const s = readFileSync(`${S}/SKILL.md`, 'utf8');
  assert.match(s, /^---\nname: seo-aeo-playbook\ndescription: .{50,1024}\n---\n/);
});

test('relative links in markdown files point at files that exist', () => {
  const files = ['README.md', 'INSTALL.md', 'CONTRIBUTING.md', 'AGENTS.md', ...DOCS, 'SOURCES.md'];
  for (const f of files) {
    for (const [, link] of readFileSync(f, 'utf8').matchAll(/\]\((?!https?:|mailto:|#)([^)#\s]+)/g)) assert.ok(existsSync(link), `${f} -> ${link}`);
  }
});

test('the plugin manifests are valid JSON with matching names', () => {
  const p = JSON.parse(readFileSync('.claude-plugin/plugin.json', 'utf8'));
  const m = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8'));
  assert.equal(p.name, 'seo-aeo-playbook'); assert.equal(m.plugins[0].name, p.name);
});

test('every script prints usage and exits 2 without its settings', () => {
  for (const f of ['indexnow-changed', 'gsc-report', 'bing-report']) {
    const r = spawnSync('node', [`${S}/scripts/${f}.mjs`], { env: { PATH: process.env.PATH }, encoding: 'utf8' });
    assert.equal(r.status, 2, f); assert.match(r.stderr, /Set /, f);
  }
});

test('ai-bots-from-logs counts bots and AI referrals, and ignores look-alike referrers', () => {
  const log = [
    '1.2.3.4 - - [04/Dec/2026:10:00:00 +0000] "GET /pricing HTTP/1.1" 200 512 "-" "Mozilla/5.0 (compatible; OAI-SearchBot/1.3; +https://openai.com/searchbot)"',
    '1.2.3.4 - - [04/Dec/2026:10:00:01 +0000] "GET /blog HTTP/1.1" 200 512 "https://chatgpt.com/" "Mozilla/5.0"',
    '1.2.3.4 - - [04/Dec/2026:10:00:02 +0000] "GET /x HTTP/1.1" 200 512 "https://notchatgpt.com.evil/" "Mozilla/5.0"',
    '1.2.3.4 - - [04/Dec/2026:10:00:03 +0000] "GET /y?utm_source=chatgpt.com HTTP/1.1" 200 512 "-" "Mozilla/5.0"',
    '{"httpRequest":{"userAgent":"Mozilla/5.0 (compatible; PerplexityBot/1.0)","requestUrl":"https://e.com/a","referer":""}}',
  ].join('\n');
  const out = JSON.parse(execFileSync('node', [`${S}/scripts/ai-bots-from-logs.mjs`], { input: log, encoding: 'utf8' }));
  assert.deepEqual(Object.keys(out.bots).sort(), ['OAI-SearchBot', 'PerplexityBot']);
  assert.deepEqual(out.aiReferrals, { 'chatgpt.com': { '/blog': 1 }, 'chatgpt.com (utm)': { '/y': 1 } });
});

test('readSitemap follows sitemap indexes and CDATA', async () => {
  const { readSitemap } = await import(`../${S}/scripts/sitemap.mjs`);
  const srv = createServer((req, res) => {
    const base = `http://127.0.0.1:${srv.address().port}`;
    res.end(req.url === '/sitemap.xml'
      ? `<?xml version="1.0"?><sitemapindex><sitemap><loc>${base}/a.xml</loc></sitemap><sitemap><loc>${base}/b.xml</loc></sitemap></sitemapindex>`
      : req.url === '/a.xml' ? '<urlset><url><loc><![CDATA[https://e.com/one]]></loc><lastmod>2026-12-01</lastmod></url></urlset>'
      : '<urlset><url><loc>https://e.com/two?a=1&amp;b=2</loc></url></urlset>');
  }).listen(0);
  await new Promise((r) => srv.on('listening', r));
  try {
    const got = await readSitemap(`http://127.0.0.1:${srv.address().port}/sitemap.xml`);
    assert.deepEqual(got, [{ loc: 'https://e.com/one', lastmod: '2026-12-01' }, { loc: 'https://e.com/two?a=1&b=2', lastmod: '' }]);
  } finally { srv.close(); }
});

test('robots template uses one group for everyone (named groups would escape its rules)', () => {
  const live = readFileSync('templates/robots.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));
  assert.deepEqual(live.filter((l) => /^user-agent:/i.test(l)), ['User-agent: *']);
});
