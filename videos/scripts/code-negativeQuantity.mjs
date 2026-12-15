// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/negativeQuantity/code.ts を作る。
// 使い方: node scripts/code-negativeQuantity.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  FORM: ['lab44_negative_quantity/exercise.py', 5, 6],
  BEFORE: ['lab44_negative_quantity/exercise.py', 13, 22],
  ALLOW: ['lab44_negative_quantity/solution.py', 2, 2],
  FIX: ['lab44_negative_quantity/solution.py', 14, 19],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/negativeQuantity', { recursive: true });
writeFileSync('src/videos/negativeQuantity/code.ts', out);
console.log(out);
