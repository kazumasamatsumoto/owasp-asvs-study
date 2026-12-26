import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab162_parrot_return/exercise.py',
  start: 13,
  code: `def cancel(inn, number, name):
    """予約を取り消して、空きを 1 部屋増やす"""
    booking = inn.bookings[number]
    if booking["name"] != name:  # ❌ 取り消しずみかは、見ていない
        raise ValueError("ご本人の予約ではありません")
    booking["state"] = "取り消し"
    inn.free += 1`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab162_parrot_return/solution.py',
  start: 13,
  code: `def cancel(inn, number, name):
    """予約を取り消して、空きを 1 部屋増やす"""
    booking = inn.bookings[number]
    if booking["name"] != name:
        raise ValueError("ご本人の予約ではありません")
    if booking["state"] != "予約中":  # ✅ 返せるのは、1 回だけ
        raise ValueError("もう取り消しずみです")
    booking["state"] = "取り消し"
    inn.free += 1`,
};
