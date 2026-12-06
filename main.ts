// One Line, No Mercy: Roast Your Wi-Fi — entry program (Node 22, stdlib only).
//
// The roast in one breath: five bars, no backbone. It dies the instant a
// meeting starts, then blames the microwave with a straight face.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const ROAST =
  'My Wi-Fi has five bars and the backbone of a wet napkin — it dies the second the meeting starts, then blames the microwave with a straight face.';

// The sealed scorer takes 1-180 characters of non-whitespace on exactly
// one line. Check the roast before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 180) {
    throw new Error(`roast is ${line.length} chars, over the 180-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('roast must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('roast must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('roast must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('roast must not contain a double space');
  }
}

checkLine(ROAST);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, ROAST, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different roast.
const landed = readFileSync(dest, 'utf8');
if (landed !== ROAST) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(ROAST)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${ROAST.length} chars, ${ROAST.split(' ').length} words)`);
