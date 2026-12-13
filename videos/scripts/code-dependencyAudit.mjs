// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/dependencyAudit/code.ts を作る。
// 使い方: node scripts/code-dependencyAudit.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  REQ: ['lab40_dependency_audit/exercise.py', 3, 9],
  INST: ['lab40_dependency_audit/exercise.py', 11, 22],
  ADV: ['lab40_dependency_audit/advisories.json', 1, 7],
  AUDIT: ['lab40_dependency_audit/audit.py', 19, 34],
  FIX: ['lab40_dependency_audit/solution.py', 3, 22],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/dependencyAudit', { recursive: true });
writeFileSync('src/videos/dependencyAudit/code.ts', out);
console.log(out);
