// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/autoScanner/code.ts を作る。
// 使い方: node scripts/code-autoScanner.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  SITE: ['lab31_auto_scanner/exercise.py', 17, 31],
  SPIDER: ['lab31_auto_scanner/scanner.py', 22, 32],
  PASSIVE: ['lab31_auto_scanner/scanner.py', 35, 38],
  PAYLOADS: ['lab31_auto_scanner/scanner.py', 10, 13],
  ACTIVE: ['lab31_auto_scanner/scanner.py', 41, 51],
  FIX: ['lab31_auto_scanner/solution.py', 19, 32],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/autoScanner', { recursive: true });
writeFileSync('src/videos/autoScanner/code.ts', out);
console.log(out);
