// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/missingPage/code.ts を作る。
// 使い方: node scripts/code-missingPage.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab171_missing_page/exercise.py', 4, 17],
  FIX: ['lab171_missing_page/solution.py', 7, 16],
  END: ['lab171_missing_page/solution.py', 14, 20],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/missingPage', { recursive: true });
writeFileSync('src/videos/missingPage/code.ts', out);
console.log(out);
