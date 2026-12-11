// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/sourceCodeScan/code.ts を作る。
// 使い方: node scripts/code-sourceCodeScan.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  TOP: ['lab37_source_code_scan/exercise.py', 5, 6],
  SHOP: ['lab37_source_code_scan/exercise.py', 18, 37],
  RULE: ['lab37_source_code_scan/sast.py', 11, 13],
  RULES: ['lab37_source_code_scan/sast.py', 25, 29],
  SCAN: ['lab37_source_code_scan/sast.py', 33, 42],
  FIX: ['lab37_source_code_scan/solution.py', 20, 39],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/sourceCodeScan', { recursive: true });
writeFileSync('src/videos/sourceCodeScan/code.ts', out);
console.log(out);
