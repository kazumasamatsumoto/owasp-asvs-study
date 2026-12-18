// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/nosqlInjection/code.ts を作る。
// 使い方: node scripts/code-nosqlInjection.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab51_nosql_injection/exercise.py', 5, 11],
  FIX: ['lab51_nosql_injection/solution.py', 5, 14],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/nosqlInjection', { recursive: true });
writeFileSync('src/videos/nosqlInjection/code.ts', out);
console.log(out);
