// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/struts/code.ts を作る。
// 使い方: node scripts/code-struts.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  PARSE: ['lab33_header_expression/exercise.py', 25, 38],
  MESSAGE: ['lab33_header_expression/exercise.py', 13, 22],
  FIX: ['lab33_header_expression/solution.py', 32, 38],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/struts', { recursive: true });
writeFileSync('src/videos/struts/code.ts', out);
console.log(out);
