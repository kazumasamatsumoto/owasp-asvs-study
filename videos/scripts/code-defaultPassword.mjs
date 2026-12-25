// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/defaultPassword/code.ts を作る。
// 使い方: node scripts/code-defaultPassword.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab77_default_password/exercise.py', 6, 17],
  FIX: ['lab77_default_password/solution.py', 6, 19],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/defaultPassword', { recursive: true });
writeFileSync('src/videos/defaultPassword/code.ts', out);
console.log(out);
