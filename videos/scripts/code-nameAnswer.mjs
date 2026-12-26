// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/nameAnswer/code.ts を作る。
// 使い方: node scripts/code-nameAnswer.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab117_answer_in_name/exercise.py', 5, 14],
  HALF: ['lab117_answer_in_name/halfway.py', 14, 16],
  FIX: ['lab117_answer_in_name/solution.py', 7, 17],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/nameAnswer', { recursive: true });
writeFileSync('src/videos/nameAnswer/code.ts', out);
console.log(out);
