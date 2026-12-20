// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/csvInjection/code.ts を作る。
// 使い方: node scripts/code-csvInjection.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab54_csv_injection/exercise.py', 6, 14],
  FIX_CELL: ['lab54_csv_injection/solution.py', 5, 11],
  FIX_USE: ['lab54_csv_injection/solution.py', 14, 22],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/csvInjection', { recursive: true });
writeFileSync('src/videos/csvInjection/code.ts', out);
console.log(out);
