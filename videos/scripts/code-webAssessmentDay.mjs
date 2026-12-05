// 画面に出すコードを labs/ の実物から行範囲で切り出し、src/videos/webAssessmentDay/code.ts を作る。
// 使い方: node scripts/code-webAssessmentDay.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PICK = {
  SITE: ['lab28_web_assessment_day/exercise.py', 16, 24],
  SCOPE: ['lab28_web_assessment_day/checks.py', 6, 10],
  SEND: ['lab28_web_assessment_day/checks.py', 21, 25],
  ASSESS: ['lab28_web_assessment_day/checks.py', 31, 41],
  FIX: ['lab28_web_assessment_day/solution.py', 18, 25],
};
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = "import type { Snippet } from '../../parts/snippet';\n";
for (const [name, [file, from, to]] of Object.entries(PICK)) {
  const code = readFileSync(`../labs/${file}`, 'utf8').split('\n').slice(from - 1, to).join('\n');
  out += `\nexport const ${name}: Snippet = {\n  repo: 'labs',\n  file: '${file}',\n  start: ${from},\n  code: \`${esc(code)}\`,\n};\n`;
}
mkdirSync('src/videos/webAssessmentDay', { recursive: true });
writeFileSync('src/videos/webAssessmentDay/code.ts', out);
console.log(out);
