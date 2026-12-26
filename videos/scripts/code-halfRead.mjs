// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/halfRead/code.ts を作る。
// 使い方: node scripts/code-halfRead.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab111_half_read/exercise.py', 5, 7],
  HALF: ['lab111_half_read/halfway.py', 5, 7],
  FIX: ['lab111_half_read/solution.py', 4, 12],
  CHECK: ['lab111_half_read/bad_samples.py', 2, 13],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/halfRead', { recursive: true });
writeFileSync('src/videos/halfRead/code.ts', out);
console.log(out);
