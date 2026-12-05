import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab26_race_condition/exercise.py',
  start: 15,
  code: `def apply_coupon(shop: Shop, code: str, order: str) -> bool:
    """1 回だけ使えるクーポンを注文に使う。使えたら True。"""
    # ❌ 「まだ使われていないか」を確かめてから「使った印」をつけるまでに、すき間がある
    if code not in shop.unused:
        return False
    time.sleep(0.05)  # 注文に値引きを書き込む（データベースの待ち時間のつもり）
    shop.discounts.append(order)
    shop.unused.discard(code)
    return True`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab26_race_condition/solution.py',
  start: 15,
  code: `def apply_coupon(shop: Shop, code: str, order: str) -> bool:
    """1 回だけ使えるクーポンを注文に使う。使えたら True。"""
    # ✅ 確かめると印をつけるを、鍵（ロック）の中で 1 つの操作にする。先に印をつけてから書き込む
    with shop.lock:
        if code not in shop.unused:
            return False
        shop.unused.discard(code)
    time.sleep(0.05)  # 注文に値引きを書き込む（データベースの待ち時間のつもり）
    shop.discounts.append(order)
    return True`,
};
