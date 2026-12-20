import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab55_timing_compare/exercise.py',
  start: 13,
  code: `def same(a: str, b: str, clock) -> bool:
    """a と b が同じか。1 文字比べるたびに clock.tick() を呼ぶ。"""
    if len(a) != len(b):
        return False
    for x, y in zip(a, b):
        clock.tick()
        # ❌ 違う文字が見つかったら、すぐに返す
        if x != y:
            return False
    return True


def accept_payment(message: str, mac: str, clock) -> bool:
    """決済の会社からの知らせ。署名が合えば「支払い済み」にする。"""
    return same(sign(message), mac, clock)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab55_timing_compare/solution.py',
  start: 13,
  code: `def same(a: str, b: str, clock) -> bool:
    """a と b が同じか。1 文字比べるたびに clock.tick() を呼ぶ。"""
    diff = len(a) ^ len(b)
    for i, x in enumerate(a):
        clock.tick()
        y = b[i] if i < len(b) else "\\0"
        # ✅ 違いを貯めるだけ。途中で返さず、いつも最後まで比べる
        diff |= ord(x) ^ ord(y)
    return diff == 0`,
};
