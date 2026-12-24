// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/exposedGit/code.ts を作る。
// 使い方: node scripts/code-exposedGit.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab64_exposed_git/exercise.py', 6, 17],
  FIX: ['lab64_exposed_git/solution.py', 5, 13],
  FIX2: ['lab64_exposed_git/solution.py', 16, 24],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/exposedGit', { recursive: true });
writeFileSync('src/videos/exposedGit/code.ts', out);
console.log(out);
