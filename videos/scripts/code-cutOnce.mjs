// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/cutOnce/code.ts を作る。
// 使い方: node scripts/code-cutOnce.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab114_cut_once/exercise.py', 4, 10],
  HALF: ['lab114_cut_once/halfway.py', 4, 6],
  FIX: ['lab114_cut_once/solution.py', 5, 10],
  CHECK: ['lab114_cut_once/clean_check.py', 4, 10],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/cutOnce', { recursive: true });
writeFileSync('src/videos/cutOnce/code.ts', out);
console.log(out);
