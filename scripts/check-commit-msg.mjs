// Rejects commit messages that carry AI tool attribution. Commit messages
// describe the change and nothing else (owner's standing rule).
//
//   node scripts/check-commit-msg.mjs <path-to-commit-msg-file>       # commit-msg hook
//   git log --format=%B <range> | node scripts/check-commit-msg.mjs --stdin   # CI
import { readFileSync } from 'node:fs';

const TOOLS = 'claude|anthropic|copilot|chatgpt|gpt|openai|gemini|cursor|codex|devin|aider';
const BANNED = [
  new RegExp(`co-authored-by:.*\\b(${TOOLS})\\b`, 'i'),
  new RegExp(`generated (with|by).*\\b(${TOOLS}|ai)\\b`, 'i'),
  /noreply@anthropic\.com/i,
  /^claude-session:/im,
  /claude\.ai\/code\/session_/i,
  /\u{1F916}/u,
];

const source = process.argv[2];
if (!source) {
  console.error('Usage: check-commit-msg.mjs <commit-msg-file> | --stdin');
  process.exit(2);
}
const message = source === '--stdin' ? readFileSync(0, 'utf8') : readFileSync(source, 'utf8');

const hits = BANNED.filter((pattern) => pattern.test(message));
if (hits.length > 0) {
  console.error('Commit blocked: the message contains AI tool attribution.');
  hits.forEach((pattern) => console.error(`  matches ${pattern}`));
  console.error('\nRewrite the message without co-author trailers or "generated with" lines.');
  process.exit(1);
}
