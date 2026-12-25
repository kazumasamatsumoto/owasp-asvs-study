import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _web import ALL, ONE, SHOP, WAGASHI, Browser  # noqa: E402

M = load(__file__)


class TestLookalikeLink(unittest.TestCase):
    def setUp(self):
        self.web, self.asked = Browser(), []

    def tap(self, url, yes):
        def confirm(name):
            self.asked.append(name)
            return yes
        return M.tap(url, confirm, self.web.visit)

    def test_shop(self):  # いつものお店は、今までどおり、聞かずに開く
        self.assertEqual(M.label(SHOP), "osechi.example")
        self.assertEqual(self.tap(SHOP, False), "いつものお店")
        self.assertEqual(self.asked, [])

    def test_label(self):  # そっくりな別の字は、画面で見分けられる
        self.assertEqual(M.label(ONE), "xn--sechi-iye.example")
        self.assertEqual(M.label(ALL), "xn--e1ark2fh91d.example")

    def test_lookalike_is_stopped(self):  # V3.7.3 開く前に知らせて、やめられる
        for url in (ONE, ALL):
            self.assertEqual(self.tap(url, False), "開きませんでした")
        self.assertEqual(self.asked, ["xn--sechi-iye.example", "xn--e1ark2fh91d.example"])
        self.assertEqual(self.web.cards["そっくりな偽物"], 0)

    def test_japanese_name(self):  # 日本語の名前のサイトも、「はい」と答えれば開ける
        self.assertEqual(self.tap(WAGASHI, True), "日本語の名前のお店")
        self.assertEqual(len(self.asked), 1)


if __name__ == "__main__":
    unittest.main()
