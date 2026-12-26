// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/octopusTaxi/code.ts を作る。
// 使い方: node scripts/code-octopusTaxi.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab138_octopus_taxi/exercise.py', 4, 9],
  FETCH: ['lab138_octopus_taxi/_travel.py', 31, 32],
  FIX: ['lab138_octopus_taxi/solution.py', 8, 13],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/octopusTaxi', { recursive: true });
writeFileSync('src/videos/octopusTaxi/code.ts', out);
console.log(out);
