// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/shellshock/code.ts を作る。
// 使い方: node scripts/code-shellshock.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  EXECUTE: ['lab42_env_function_import/exercise.py', 8, 15],
  BEFORE: ['lab42_env_function_import/exercise.py', 33, 45],
  CGI: ['lab42_env_function_import/exercise.py', 48, 53],
  FIX: ['lab42_env_function_import/solution.py', 33, 45],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/shellshock', { recursive: true });
writeFileSync('src/videos/shellshock/code.ts', out);
console.log(out);
