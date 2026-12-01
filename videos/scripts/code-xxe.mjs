// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/xxe/code.ts を作る。
// 使い方: node scripts/code-xxe.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab21_xxe/exercise.py', 25, 33],
  NODOC: ['lab21_xxe/solution.py', 25, 28],
  USE: ['lab21_xxe/solution.py', 38, 38],
  FIX: ['lab21_xxe/solution.py', 31, 41],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
writeFileSync('src/videos/xxe/code.ts', out);
console.log(out);
