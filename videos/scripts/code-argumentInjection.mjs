// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/argumentInjection/code.ts を作る。
// 使い方: node scripts/code-argumentInjection.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab65_argument_injection/exercise.py', 9, 16],
  LOGIN: ['lab65_argument_injection/_login.py', 13, 24],
  FIX: ['lab65_argument_injection/solution.py', 10, 20],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/argumentInjection', { recursive: true });
writeFileSync('src/videos/argumentInjection/code.ts', out);
console.log(out);
