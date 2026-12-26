// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/sameBirthday/code.ts を作る。
// 使い方: node scripts/code-sameBirthday.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab130_same_birthday/exercise.py', 4, 10],
  HALF: ['lab130_same_birthday/halfway.py', 4, 11],
  FIX: ['lab130_same_birthday/solution.py', 4, 14],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/sameBirthday', { recursive: true });
writeFileSync('src/videos/sameBirthday/code.ts', out);
console.log(out);
