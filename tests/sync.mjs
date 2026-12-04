// Copies the canonical root guidelines into the skill's references/ folder (npm run sync).
import { copyFileSync } from 'node:fs';
export const DOCS = ['GUIDELINES.md', 'ENGINES.md', 'CHECKLIST.md', 'TOOLS.md'];
if (import.meta.url === `file://${process.argv[1]}`) for (const d of DOCS) { copyFileSync(d, `skills/seo-aeo-playbook/references/${d}`); console.log('synced', d); }
