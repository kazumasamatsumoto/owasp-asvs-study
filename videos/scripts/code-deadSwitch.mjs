// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/deadSwitch/code.ts を作る。
// 使い方: node scripts/code-deadSwitch.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab147_dead_switch/exercise.py', 3, 12],
  FIX: ['lab147_dead_switch/solution.py', 3, 12],
  LOGIN: ['lab147_dead_switch/_points.py', 26, 32],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/deadSwitch', { recursive: true });
writeFileSync('src/videos/deadSwitch/code.ts', out);
console.log(out);
