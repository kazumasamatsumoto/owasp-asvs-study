// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/massAssignment/code.ts を作る。
// 使い方: node scripts/code-massAssignment.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab22_mass_assignment/exercise.py', 9, 14],
  ALLOW: ['lab22_mass_assignment/solution.py', 3, 4],
  FIX: ['lab22_mass_assignment/solution.py', 12, 22],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
writeFileSync('src/videos/massAssignment/code.ts', out);
console.log(out);
