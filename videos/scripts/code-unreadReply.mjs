// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/unreadReply/code.ts を作る。
// 使い方: node scripts/code-unreadReply.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab115_unread_reply/exercise.py', 5, 9],
  TAKE: ['lab115_unread_reply/halfway.py', 5, 6],
  HALF: ['lab115_unread_reply/halfway.py', 11, 13],
  FIX: ['lab115_unread_reply/solution.py', 5, 10],
  CHECK: ['lab115_unread_reply/unread_check.py', 5, 11],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/unreadReply', { recursive: true });
writeFileSync('src/videos/unreadReply/code.ts', out);
console.log(out);
