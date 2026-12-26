// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/copyMachine/code.ts を作る。
// 使い方: node scripts/code-copyMachine.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab137_copy_machine/exercise.py', 4, 6],
  NEW: ['lab137_copy_machine/_school.py', 27, 28],
  FIX: ['lab137_copy_machine/solution.py', 4, 6],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/copyMachine', { recursive: true });
writeFileSync('src/videos/copyMachine/code.ts', out);
console.log(out);
