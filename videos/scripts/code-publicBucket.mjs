// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/publicBucket/code.ts を作る。
// 使い方: node scripts/code-publicBucket.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab93_public_bucket/exercise.py', 3, 7],
  HALF: ['lab93_public_bucket/halfway.py', 3, 8],
  FIX: ['lab93_public_bucket/solution.py', 3, 9],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/publicBucket', { recursive: true });
writeFileSync('src/videos/publicBucket/code.ts', out);
console.log(out);
