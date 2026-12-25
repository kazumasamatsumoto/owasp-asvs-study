import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
CAKE = (200, _shop.charge("cake", 3200))


class TestHiddenPrice(unittest.TestCase):
    def test_normal_order(self):  # 画面のまま押せば、値段表のとおりに買える
        self.assertEqual(M.order(_shop.press_button(M.cart_page("cake"))), CAKE)
        self.assertEqual(M.order(_shop.press_button(M.cart_page("cookie"))), (200, _shop.charge("cookie", 400)))

    def test_price_from_browser_is_not_used(self):  # V2.2.2 どんな値段が届いても、支払うのは値段表の値段
        for price in ("1", "0", "-3200", "3199", "100", "abc", ""):
            with self.subTest(price=price):
                self.assertEqual(M.order(f"item=cake&price={price}"), CAKE)

    def test_price_is_not_needed(self):
        self.assertEqual(M.order("item=cake"), CAKE)

    def test_page_does_not_carry_price(self):  # 使わない値は、画面にも入れない
        self.assertNotIn("price", _shop.read_form(_shop.press_button(M.cart_page("cake"))))

    def test_unknown_item_is_refused(self):
        for body in ("item=gold&price=1", "price=1", ""):
            with self.subTest(body=body):
                self.assertEqual(M.order(body)[0], 400)


if __name__ == "__main__":
    unittest.main()
