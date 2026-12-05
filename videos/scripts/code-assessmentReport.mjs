// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/assessmentReport/code.ts を作る。
// 使い方: node scripts/code-assessmentReport.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  SITE: ['lab34_assessment_report/exercise.py', 8, 17],
  RISK: ['lab34_assessment_report/report.py', 6, 11],
  FINDING: ['lab34_assessment_report/report.py', 13, 21],
  REPRO: ['lab34_assessment_report/report.py', 37, 47],
  FIX: ['lab34_assessment_report/solution.py', 8, 17],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/assessmentReport', { recursive: true });
writeFileSync('src/videos/assessmentReport/code.ts', out);
console.log(out);
