import sys
import threading
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


def at_once(shop, code, n):
    """同じクーポンを n 個の注文で同時に使う。使えた数を返す。"""
    start = threading.Barrier(n)
    ok = []

    def one(i):
        start.wait()
        if M.apply_coupon(shop, code, f"order-{i}"):
            ok.append(i)

    threads = [threading.Thread(target=one, args=(i,)) for i in range(1, n + 1)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return len(ok)


class TestRaceCondition(unittest.TestCase):
    def test_normal_use(self):
        shop = M.Shop(["WELCOME-1000"])
        self.assertTrue(M.apply_coupon(shop, "WELCOME-1000", "order-1"))
        self.assertEqual(shop.discounts, ["order-1"])

    def test_second_use_refused(self):
        shop = M.Shop(["WELCOME-1000"])
        M.apply_coupon(shop, "WELCOME-1000", "order-1")
        self.assertFalse(M.apply_coupon(shop, "WELCOME-1000", "order-2"))

    def test_unknown_code(self):
        self.assertFalse(M.apply_coupon(M.Shop(["WELCOME-1000"]), "FREE-9999", "order-1"))

    def test_at_once_only_one(self):  # V2.3.4, V15.4.2（同時に送っても 1 回だけ）
        for _ in range(3):
            shop = M.Shop(["WELCOME-1000"])
            self.assertEqual(at_once(shop, "WELCOME-1000", 10), 1)
            self.assertEqual(len(shop.discounts), 1)

    def test_other_coupons_still_work(self):
        shop = M.Shop(["A-1", "B-2"])
        at_once(shop, "A-1", 5)
        self.assertTrue(M.apply_coupon(shop, "B-2", "order-x"))


if __name__ == "__main__":
    unittest.main()
