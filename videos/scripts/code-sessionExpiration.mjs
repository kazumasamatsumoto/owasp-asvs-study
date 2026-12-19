// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/sessionExpiration/code.ts を作る。
// 使い方: node scripts/code-sessionExpiration.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab53_session_expiration/exercise.py', 5, 15],
  FIX_OUT: ['lab53_session_expiration/solution.py', 8, 12],
  FIX_CHECK: ['lab53_session_expiration/solution.py', 4, 23],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/sessionExpiration', { recursive: true });
writeFileSync('src/videos/sessionExpiration/code.ts', out);
console.log(out);
