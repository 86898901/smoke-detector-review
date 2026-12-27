const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'The charcoal had faint notes of steak. I suggested taking it off the stove. The chef took me off the ceiling.';
const outputDir = process.env.OUTPUT_DIR || '/output';
const line = entry + '\n';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line);
process.stdout.write(line);
