// Runs every access-rule test in supabase/tests/ against a database with the
// migrations applied. Each test ends by raising "... TEST PASSED", which also
// rolls back everything it created; any other error is a failure.
//
//   supabase start                 # local stack, then:
//   node scripts/test-db.mjs
//   DATABASE_URL=postgresql://... node scripts/test-db.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';

const LOCAL_STACK = 'postgresql://postgres:postgres@127.0.0.1:54322/postgres';
const url = process.env.DATABASE_URL || LOCAL_STACK;
const dir = 'supabase/tests';

const files = existsSync(dir)
  ? readdirSync(dir)
      .filter((name) => name.endsWith('.sql'))
      .sort()
  : [];

if (files.length === 0) {
  console.log(`No tests in ${dir}.`);
  process.exit(0);
}

let failed = 0;
for (const name of files) {
  const result = spawnSync(
    'psql',
    [url, '-X', '-q', '-v', 'ON_ERROR_STOP=1', '-f', `${dir}/${name}`],
    {
      encoding: 'utf8',
    },
  );
  if (result.error) {
    console.error(`Could not run psql: ${result.error.message}`);
    process.exit(1);
  }
  const output = `${result.stdout}${result.stderr}`.trim();
  if (/ERROR:\s+[A-Z0-9 _-]*TEST PASSED/.test(output)) {
    console.log(`pass  ${name}`);
  } else {
    failed += 1;
    console.error(`FAIL  ${name}\n${output}\n`);
  }
}

console.log(`\n${files.length - failed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
