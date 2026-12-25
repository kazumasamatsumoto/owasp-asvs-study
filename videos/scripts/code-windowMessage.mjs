// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/windowMessage/code.ts を作る。
// 使い方: node scripts/code-windowMessage.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab91_window_message/exercise.py', 4, 9],
  HALF: ['lab91_window_message/halfway.py', 4, 9],
  FIX: ['lab91_window_message/solution.py', 3, 14],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/windowMessage', { recursive: true });
writeFileSync('src/videos/windowMessage/code.ts', out);
console.log(out);
