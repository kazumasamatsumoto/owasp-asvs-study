// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/skipSecondStep/code.ts を作る。
// 使い方: node scripts/code-skipSecondStep.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  LOGIN: ['lab62_skip_second_step/exercise.py', 4, 10],
  MYPAGE: ['lab62_skip_second_step/exercise.py', 21, 25],
  FIX: ['lab62_skip_second_step/solution.py', 4, 21],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/skipSecondStep', { recursive: true });
writeFileSync('src/videos/skipSecondStep/code.ts', out);
console.log(out);
