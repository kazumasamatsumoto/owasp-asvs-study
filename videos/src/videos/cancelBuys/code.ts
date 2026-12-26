import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab146_cancel_buys/exercise.py',
  start: 5,
  code: `def approve(screen, family):
    """おうちの人の暗証番号を聞いて、結果の番号を返す（0 なら、買ってよい）"""
    if result := ask_pin(screen) == OK:  # ❌ 番号ではなく、「OK か？」の答えが入る
        result = check_pin(screen, family)
    return result`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab146_cancel_buys/solution.py',
  start: 5,
  code: `def approve(screen, family):
    """おうちの人の暗証番号を聞いて、結果の番号を返す（0 なら、買ってよい）"""
    result = ask_pin(screen)  # ✅ まず、番号をしまう
    if result != OK:          # ✅ それから、くらべる
        return result
    return check_pin(screen, family)`,
};
