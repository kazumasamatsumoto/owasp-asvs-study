// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/internalHeader/code.ts を作る。
// 使い方: node scripts/code-internalHeader.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab88_internal_header/exercise.py', 3, 13],
  FIX: ['lab88_internal_header/solution.py', 4, 15],
  FIX2: ['lab88_internal_header/solution.py', 18, 23],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/internalHeader', { recursive: true });
writeFileSync('src/videos/internalHeader/code.ts', out);
console.log(out);
