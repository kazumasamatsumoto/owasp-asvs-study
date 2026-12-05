// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/log4shell/code.ts を作る。
// 使い方: node scripts/code-log4shell.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  HANDLER: ['lab24_log_lookup/exercise.py', 28, 31],
  BEFORE: ['lab24_log_lookup/exercise.py', 13, 25],
  FIX: ['lab24_log_lookup/solution.py', 10, 12],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/log4shell', { recursive: true });
writeFileSync('src/videos/log4shell/code.ts', out);
console.log(out);
