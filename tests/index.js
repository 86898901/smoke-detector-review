const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');

test('the entry meets the bounty format and matches stdout', (t) => {
  const temp = mkdtempSync(join(__dirname, 'run-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const output = join(temp, 'output');
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: output },
  });
  const file = readFileSync(join(output, 'entry.txt'));
  assert.deepEqual(stdout, file);
  const text = file.toString('utf8');
  assert.match(text, /^[^\r\n\u2028\u2029]+\n$/);
  const entry = text.slice(0, -1);
  assert.ok(entry.trim().length > 0);
  assert.ok([...entry].length <= 180);
});
