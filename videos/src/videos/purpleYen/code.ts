import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab156_purple_yen/exercise.py',
  start: 4,
  code: `def pay(balance, text):
    """打たれた金額を払い、残りの残高を返す"""
    yen = float(text)
    if yen <= 0 or yen > balance:  # ❌
        raise ValueError("払えません")
    return balance - yen`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab156_purple_yen/solution.py',
  start: 4,
  code: `def pay(balance, text):
    """打たれた金額を払い、残りの残高を返す"""
    yen = int(text)  # ✅ 円は整数だけ
    if not 1 <= yen <= balance:  # ✅ よい時だけ通す
        raise ValueError("払えません")
    return balance - yen`,
};
