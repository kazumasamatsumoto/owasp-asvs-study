// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/silentAlarm/code.ts を作る。
// 使い方: node scripts/code-silentAlarm.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab101_silent_failures/exercise.py', 4, 13],
  HALF: ['lab101_silent_failures/halfway.py', 4, 12],
  FIX: ['lab101_silent_failures/solution.py', 4, 14],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/silentAlarm', { recursive: true });
writeFileSync('src/videos/silentAlarm/code.ts', out);
console.log(out);
