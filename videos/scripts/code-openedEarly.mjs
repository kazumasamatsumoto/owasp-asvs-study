// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/openedEarly/code.ts を作る。
// 使い方: node scripts/code-openedEarly.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab123_opened_early/exercise.py', 4, 9],
  HALF: ['lab123_opened_early/halfway.py', 5, 8],
  FIX: ['lab123_opened_early/solution.py', 7, 10],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/openedEarly', { recursive: true });
writeFileSync('src/videos/openedEarly/code.ts', out);
console.log(out);
