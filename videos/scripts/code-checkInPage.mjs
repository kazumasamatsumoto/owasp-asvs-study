// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/checkInPage/code.ts を作る。
// 使い方: node scripts/code-checkInPage.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab112_check_in_page/exercise.html', 7, 13],
  HALF: ['lab112_check_in_page/halfway.py', 9, 12],
  FIX: ['lab112_check_in_page/solution.py', 8, 17],
  CHECK: ['lab112_check_in_page/leak_check.py', 4, 9],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/checkInPage', { recursive: true });
writeFileSync('src/videos/checkInPage/code.ts', out);
console.log(out);
