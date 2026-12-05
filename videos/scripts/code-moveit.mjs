// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/moveit/code.ts を作る。
// 使い方: node scripts/code-log4shell.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab27_file_transfer_sqli/exercise.py', 15, 19],
  FIX: ['lab27_file_transfer_sqli/solution.py', 15, 19],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/moveit', { recursive: true });
writeFileSync('src/videos/moveit/code.ts', out);
console.log(out);
