// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/shortLink/code.ts を作る。
// 使い方: node scripts/code-shortLink.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab118_short_link/exercise.py', 5, 10],
  HALF: ['lab118_short_link/halfway.py', 7, 10],
  FIX: ['lab118_short_link/solution.py', 1, 7],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/shortLink', { recursive: true });
writeFileSync('src/videos/shortLink/code.ts', out);
console.log(out);
