// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/tinyExchange/code.ts を作る。
// 使い方: node scripts/code-tinyExchange.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab100_tiny_exchange/exercise.py', 2, 10],
  HALF: ['lab100_tiny_exchange/halfway.py', 6, 11],
  FIX: ['lab100_tiny_exchange/solution.py', 5, 16],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/tinyExchange', { recursive: true });
writeFileSync('src/videos/tinyExchange/code.ts', out);
console.log(out);
