// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/sameWeight/code.ts を作る。
// 使い方: node scripts/code-sameWeight.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab127_same_weight/exercise.py', 2, 12],
  HALF: ['lab127_same_weight/halfway.py', 5, 7],
  FIX: ['lab127_same_weight/solution.py', 2, 12],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/sameWeight', { recursive: true });
writeFileSync('src/videos/sameWeight/code.ts', out);
console.log(out);
