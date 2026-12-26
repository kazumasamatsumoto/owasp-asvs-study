// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/fromLine/code.ts を作る。
// 使い方: node scripts/code-fromLine.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab113_from_line/exercise.py', 8, 13],
  HALF: ['lab113_from_line/halfway.py', 11, 15],
  FIX: ['lab113_from_line/solution.py', 8, 18],
  CHECK: ['lab113_from_line/dns_check.py', 4, 12],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/fromLine', { recursive: true });
writeFileSync('src/videos/fromLine/code.ts', out);
console.log(out);
