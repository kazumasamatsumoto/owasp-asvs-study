// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/testCode/code.ts を作る。
// 使い方: node scripts/code-testCode.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab110_test_code/exercise.py', 4, 7],
  HALF: ['lab110_test_code/halfway.py', 4, 7],
  FIX: ['lab110_test_code/solution.py', 4, 10],
  CHECK: ['lab110_test_code/release_check.py', 2, 7],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/testCode', { recursive: true });
writeFileSync('src/videos/testCode/code.ts', out);
console.log(out);
