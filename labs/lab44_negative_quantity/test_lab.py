import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


class TestNegativeQuantity(unittest.TestCase):
    def assert_refused(self, cart):
        """断られて、残高も在庫も変わらないこと。"""
        shop = M.Shop()
        wallet, stock = dict(shop.wallet), dict(shop.stock)
        self.assertFalse(shop.order("mallory", cart)["ok"])
        self.assertEqual((shop.wallet, shop.stock), (wallet, stock))

    def test_negative_quantity_does_not_add_money(self):  # V2.2.1
        self.assert_refused([("mug", "-3")])

    def test_negative_line_does_not_cancel_the_price(self):  # V2.2.1（合計は 0 円で、マイナスではない）
        self.assert_refused([("headphone", "1"), ("mug", "-8")])

    def test_other_unexpected_quantities(self):  # V2.2.1・V2.2.2（画面が入れさせない値も、サーバーで断る）
        for qty in ["0", "11", "1.5", "", "abc", "1_0", " 1", "１"]:
            with self.subTest(qty=qty):
                self.assert_refused([("mug", qty)])

    def test_normal_order(self):
        shop = M.Shop()
        self.assertEqual(shop.order("alice", [("headphone", "1"), ("mug", "2")]), {"ok": True, "total": 15000})
        self.assertEqual(shop.wallet["alice"], 5000)
        self.assertEqual(shop.stock, {"headphone": 4, "mug": 18})

    def test_not_enough_money(self):
        self.assert_refused([("headphone", "1")])


if __name__ == "__main__":
    unittest.main()
