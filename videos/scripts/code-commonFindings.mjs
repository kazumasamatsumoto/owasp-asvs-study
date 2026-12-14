// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/commonFindings/code.ts を作る。
// 使い方: node scripts/code-commonFindings.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  APP: ['lab43_common_findings/exercise.py', 20, 29],
  CHECK: ['lab43_common_findings/check.py', 7, 23],
  HDRS: ['lab43_common_findings/solution.py', 6, 12],
  FIX: ['lab43_common_findings/solution.py', 28, 38],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/commonFindings', { recursive: true });
writeFileSync('src/videos/commonFindings/code.ts', out);
console.log(out);
