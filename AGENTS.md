# Agent guide

For agents installing or working on [seo-aeo-playbook](https://github.com/Mahad-007/seo-aeo-playbook).

## Installing for a user

The skill is the folder `skills/seo-aeo-playbook/` (a standard `SKILL.md` skill with `references/` and `scripts/`). Copy
that folder, not the repo root, into the user's skills directory:

| Agent | User-level folder |
|---|---|
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |
| Cursor | `~/.cursor/skills/` |
| Gemini CLI | `~/.gemini/skills/` |
| Other Agent Skills runtimes | `~/.agents/skills/` or their documented folder |

Then tell the user to ask for an SEO/AEO audit of their site in plain words. Don't create API keys or accounts for them.

## Working on the repo

- The guidelines at the repo root (`GUIDELINES.md`, `ENGINES.md`, `CHECKLIST.md`, `TOOLS.md`) are canonical. The copies
  in `skills/seo-aeo-playbook/references/` must stay identical: run `npm run sync` after editing them.
- `PROMPT.md` is the audit as one paste-in prompt; keep it in step with `SKILL.md`.
- Run `npm test` before proposing changes (no install needed; it uses Node's built-in test runner).
- Every new or changed rule needs a dated source; read `CONTRIBUTING.md`.
