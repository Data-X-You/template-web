// Copy rule: no em dashes in anything a visitor or customer can read.
// Use a period, comma or colon instead. Code comments are exempt, so lines
// that are only a comment are skipped. Fails with a file:line list.
//
//   node scripts/check-copy.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Folders and files that hold user-facing text. Add more as the project grows.
const ROOTS = ['src'];
const SKIP = /(^|\/)(node_modules|\.next|\.expo|dist|coverage)(\/|$)|\.test\.[jt]sx?$/;
const EXTS = /\.(tsx?|jsx?|mdx?|json|css|html)$/;
const EM_DASH = '\u2014';
const COMMENT_ONLY = /^\s*(\/\/|\/\*|\*|<!--|\{\s*\/\*)/;

const violations = [];

function walk(path) {
  if (SKIP.test(path)) return;
  if (statSync(path).isDirectory()) {
    readdirSync(path).forEach((name) => walk(join(path, name)));
  } else if (EXTS.test(path)) {
    readFileSync(path, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (line.includes(EM_DASH) && !COMMENT_ONLY.test(line)) {
          violations.push(`${path}:${i + 1}  ${line.trim().slice(0, 100)}`);
        }
      });
  }
}

ROOTS.filter((root) => existsSync(root)).forEach(walk);

if (violations.length > 0) {
  console.error(`Copy check failed: ${violations.length} em dash(es) in user-facing source.`);
  console.error('Reword with a period, comma or colon.\n');
  violations.forEach((v) => console.error(`  ${v}`));
  process.exit(1);
}

console.log('Copy check passed: no em dashes in user-facing source.');
