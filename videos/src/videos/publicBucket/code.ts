import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab93_public_bucket/exercise.py',
  start: 3,
  code: `# クラウドの置き場の設定（だれが・何を・どこまで）
SETTINGS = [
    # ❌ ロゴを見せたいだけなのに、だれでも（*）、一覧も中身も、全部
    {"who": "*", "can": ["list", "get"], "path": "*"},
]`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab93_public_bucket/halfway.py',
  start: 3,
  code: `# クラウドの置き場の設定（だれが・何を・どこまで）
SETTINGS = [
    # 一覧（list）だけ、見せないようにした
    {"who": "*", "can": ["get"], "path": "*"},
    {"who": "print-staff", "can": ["list", "get"], "path": "*"},
]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab93_public_bucket/solution.py',
  start: 3,
  code: `# クラウドの置き場の設定（だれが・何を・どこまで）
SETTINGS = [
    # ✅ だれでも見てよいのは、public/ の中だけ
    {"who": "*", "can": ["get"], "path": "public/*"},
    # ✅ 宛名の表は、印刷の係だけ
    {"who": "print-staff", "can": ["list", "get"], "path": "*"},
]`,
};
