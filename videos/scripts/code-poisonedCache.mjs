// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/poisonedCache/code.ts を作る。
// 使い方: node scripts/code-poisonedCache.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab108_poisoned_cache/exercise.py', 4, 8],
  CACHE: ['lab108_poisoned_cache/_site.py', 27, 32],
  HALF: ['lab108_poisoned_cache/halfway.py', 4, 6],
  FIX: ['lab108_poisoned_cache/solution.py', 3, 7],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/poisonedCache', { recursive: true });
writeFileSync('src/videos/poisonedCache/code.ts', out);
console.log(out);
