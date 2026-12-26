// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/backButton/code.ts を作る。
// 使い方: node scripts/code-backButton.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab103_back_button/exercise.py', 5, 9],
  HALF: ['lab103_back_button/halfway.py', 5, 10],
  FIX: ['lab103_back_button/solution.py', 5, 10],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/backButton', { recursive: true });
writeFileSync('src/videos/backButton/code.ts', out);
console.log(out);
