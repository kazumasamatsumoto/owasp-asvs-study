// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/openedDoor/code.ts を作る。
// 使い方: node scripts/code-openedDoor.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab129_opened_door/exercise.py', 4, 10],
  HALF: ['lab129_opened_door/halfway.py', 4, 12],
  FIX: ['lab129_opened_door/solution.py', 2, 13],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/openedDoor', { recursive: true });
writeFileSync('src/videos/openedDoor/code.ts', out);
console.log(out);
