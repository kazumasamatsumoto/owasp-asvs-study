// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/reusedNumber/code.ts を作る。
// 使い方: node scripts/code-reusedNumber.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab122_reused_number/exercise.py', 3, 10],
  HALF: ['lab122_reused_number/halfway.py', 3, 10],
  FIX: ['lab122_reused_number/solution.py', 3, 12],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/reusedNumber', { recursive: true });
writeFileSync('src/videos/reusedNumber/code.ts', out);
console.log(out);
