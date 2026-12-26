// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/farRuler/code.ts を作る。
// 使い方: node scripts/code-farRuler.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab128_far_ruler/exercise.py', 4, 7],
  HALF: ['lab128_far_ruler/halfway.py', 4, 6],
  FIX: ['lab128_far_ruler/solution.py', 2, 10],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/farRuler', { recursive: true });
writeFileSync('src/videos/farRuler/code.ts', out);
console.log(out);
