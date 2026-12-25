// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/react2shell/code.ts を作る。
// 使い方: node scripts/code-react2shell.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab94_window_roster/exercise.py', 2, 8],
  HALF: ['lab94_window_roster/halfway.py', 5, 10],
  FIX: ['lab94_window_roster/solution.py', 4, 13],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/react2shell', { recursive: true });
writeFileSync('src/videos/react2shell/code.ts', out);
console.log(out);
