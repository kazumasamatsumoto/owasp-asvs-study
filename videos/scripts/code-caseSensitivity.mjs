// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/caseSensitivity/code.ts を作る。
// 使い方: node scripts/code-caseSensitivity.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab66_case_sensitivity/exercise.py', 5, 13],
  FIND: ['lab66_case_sensitivity/_pages.py', 10, 18],
  FIX: ['lab66_case_sensitivity/solution.py', 5, 13],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/caseSensitivity', { recursive: true });
writeFileSync('src/videos/caseSensitivity/code.ts', out);
console.log(out);
