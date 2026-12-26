// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/smsBill/code.ts を作る。
// 使い方: node scripts/code-smsBill.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab109_sms_bill/exercise.py', 5, 8],
  HALF: ['lab109_sms_bill/halfway.py', 5, 10],
  FIX: ['lab109_sms_bill/solution.py', 7, 16],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/smsBill', { recursive: true });
writeFileSync('src/videos/smsBill/code.ts', out);
console.log(out);
