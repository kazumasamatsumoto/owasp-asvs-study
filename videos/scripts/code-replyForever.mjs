// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/replyForever/code.ts を作る。
// 使い方: node scripts/code-replyForever.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab121_reply_forever/exercise.py', 5, 12],
  HALF: ['lab121_reply_forever/halfway.py', 5, 14],
  FIX: ['lab121_reply_forever/solution.py', 5, 17],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/replyForever', { recursive: true });
writeFileSync('src/videos/replyForever/code.ts', out);
console.log(out);
