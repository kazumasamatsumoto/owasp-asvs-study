// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/cutOffAddress/code.ts を作る。
// 使い方: node scripts/code-cutOffAddress.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab124_cut_off_address/exercise.py', 5, 10],
  FIX: ['lab124_cut_off_address/solution.py', 5, 11],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/cutOffAddress', { recursive: true });
writeFileSync('src/videos/cutOffAddress/code.ts', out);
console.log(out);
