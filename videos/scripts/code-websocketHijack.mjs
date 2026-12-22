// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/websocketHijack/code.ts を作る。
// 使い方: node scripts/code-websocketHijack.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  BEFORE: ['lab59_websocket_origin/exercise.py', 6, 12],
  FIX: ['lab59_websocket_origin/solution.py', 4, 15],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/websocketHijack', { recursive: true });
writeFileSync('src/videos/websocketHijack/code.ts', out);
console.log(out);
