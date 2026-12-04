# Contributing

Thanks for helping. This playbook only works if every rule holds up when someone checks it.

## The rules for rules

- **Every claim needs a source with a date**: official documentation, a study (say who ran it and how big it was), or a
  first-hand report with numbers. "Everyone knows" isn't a source.
- **Rate it honestly**: strong (official, or several first-hand reports with data), medium, weak, contested. Vendor
  studies are usually correlational; say so.
- **Show the counterexample** if you know one. A rule that's sometimes wrong should say when.
- **Nothing that games engines**: no link schemes, bulk pages, cloaking, prompt injection or fake mentions, even as
  "advanced" tips.

## Ways to help

1. **Share a result** ([template](https://github.com/Mahad-007/seo-aeo-playbook/issues/new?template=evidence.yml)): what
   you changed, the before and after numbers, the dates, and what else changed at the same time.
2. **Flag an outdated claim** ([template](https://github.com/Mahad-007/seo-aeo-playbook/issues/new?template=outdated.yml))
   with the newer source.
3. **Pull requests**: fixes to the guidelines, a new engine in ENGINES.md, a script, a translation.

## Before opening a PR

```bash
npm run sync   # copies the root guidelines into skills/seo-aeo-playbook/references/
npm test       # Node 18+, no install
```

Write plainly: short sentences, numbers instead of adjectives, British or American spelling but consistent in a file.
