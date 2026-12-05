"""Lab 26: 競合状態 — 模範解答。"""
import threading
import time

DISCOUNT = 1000  # クーポン 1 回の値引き（円）


class Shop:
    def __init__(self, codes: list[str]):
        self.unused = set(codes)  # まだ使われていないクーポン
        self.lock = threading.Lock()
        self.discounts: list[str] = []  # 値引きした注文


def apply_coupon(shop: Shop, code: str, order: str) -> bool:
    """1 回だけ使えるクーポンを注文に使う。使えたら True。"""
    # ✅ 確かめると印をつけるを、鍵（ロック）の中で 1 つの操作にする。先に印をつけてから書き込む
    with shop.lock:
        if code not in shop.unused:
            return False
        shop.unused.discard(code)
    time.sleep(0.05)  # 注文に値引きを書き込む（データベースの待ち時間のつもり）
    shop.discounts.append(order)
    return True
