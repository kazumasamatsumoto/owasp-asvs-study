import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _window import HOME, LOOKALIKE, MAP, OMIKUJI, PARENTS, THIEF, OrderWindow, shop_and_buy  # noqa: E402

M = load(__file__)


class TestWindowMessage(unittest.TestCase):
    def test_map_window_works(self):  # 地図の窓で選んだ届け先は、今までどおり入る
        self.assertEqual(shop_and_buy(M.on_message, MAP, PARENTS)["slip"]["to"], PARENTS)

    def test_other_site_is_ignored(self):  # おみくじのページからの知らせは、捨てる
        self.assertEqual(shop_and_buy(M.on_message, OMIKUJI, THIEF)["slip"]["to"], HOME)

    def test_similar_names_are_ignored(self):  # 含む・前が同じ・後ろが同じ・http も、捨てる
        for sender in (LOOKALIKE, MAP + ".evil.example", "https://evil-map.example", "http://map.example", "null"):
            with self.subTest(sender=sender):
                self.assertEqual(shop_and_buy(M.on_message, sender, THIEF)["slip"]["to"], HOME)

    def test_broken_message_is_ignored(self):  # 地図の窓からでも、形のおかしい知らせは捨てる（止まらない）
        for data in ("address", None, {}, {"type": "address"}, {"type": "address", "address": 123}, {"type": "zoom", "address": THIEF}):
            with self.subTest(data=data):
                window = OrderWindow(M.on_message)
                window.post_message(MAP, data)
                self.assertEqual(window.order["address"], HOME)


if __name__ == "__main__":
    unittest.main()
