// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/owlBasket/code.ts を作る。
// 使い方: node scripts/code-owlBasket.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  CODE: ['lab176_owl_basket/exercise.py', 14, 32],
  FIX: ['lab176_owl_basket/solution.py', 18, 40],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/owlBasket', { recursive: true });
writeFileSync('src/videos/owlBasket/code.ts', out);
console.log(out);
