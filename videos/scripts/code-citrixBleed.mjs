// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/citrixBleed/code.ts を作る。
// 使い方: node scripts/code-citrixBleed.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  FORMAT: ['lab39_session_token_leak/exercise.py', 13, 17],
  BEFORE: ['lab39_session_token_leak/exercise.py', 20, 25],
  WHOAMI: ['lab39_session_token_leak/exercise.py', 28, 30],
  FIX: ['lab39_session_token_leak/solution.py', 20, 27],
  KILL: ['lab39_session_token_leak/solution.py', 35, 38],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/citrixBleed', { recursive: true });
writeFileSync('src/videos/citrixBleed/code.ts', out);
console.log(out);
