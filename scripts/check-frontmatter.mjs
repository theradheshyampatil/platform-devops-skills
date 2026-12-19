#!/usr/bin/env node
// Verify every skills/**/SKILL.md has name + description frontmatter and
// that name matches its folder.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
let failures = 0, checked = 0;
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p);
    else if (e === 'SKILL.md') check(p);
  }
}
function check(p) {
  checked++;
  const text = readFileSync(p, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) { console.error(`FAIL ${p}: no frontmatter`); failures++; return; }
  const name = (m[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
  const desc = (m[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim();
  if (!name || !desc) { console.error(`FAIL ${p}: missing name/description`); failures++; return; }
  if (name !== basename(dirname(p))) { console.error(`FAIL ${p}: name ${name} != folder`); failures++; }
}
walk(join(root, 'skills'));
console.log(`checked ${checked} skills, ${failures} failures`);
process.exit(failures ? 1 : 0);
