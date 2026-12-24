import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _web import Browser  # noqa: E402

M = load(__file__)
SHOP = "https://shop.example"


class TestCorsReflect(unittest.TestCase):
    def setUp(self):
        self.hanako = Browser("sid-hanako")

    def test_shop_page_can_read(self):  # お店の画面からは、これまでどおり読める
        self.assertIn("花子", self.hanako.fetch(SHOP, M.me)["page_got"])

    def test_not_logged_in(self):  # ログインしていなければ、お店の画面にも会員の情報は出ない
        res = Browser(None).fetch(SHOP, M.me)
        self.assertEqual(res["status"], 401)
        self.assertNotIn("花子", res["body"])

    def test_other_sites_cannot_read(self):  # V3.4.2 許可していないサイトのページには渡らない
        for page in (
            "https://kensho.example",
            "https://shop.example.kensho.example",  # 前だけ同じ
            "https://kensho-shop.example",  # 後ろだけ同じ
            "http://shop.example",  # https ではない
            "https://shop.example:8443",  # ポートが違う
            "null",  # 砂場（sandbox）の iframe など
        ):
            with self.subTest(page=page):
                res = self.hanako.fetch(page, M.me)
                self.assertIsNone(res["page_got"])
                self.assertNotIn("Access-Control-Allow-Origin", res["headers"])

    def test_vary_origin(self):  # Origin で返事が変わることを、キャッシュに伝えたままにする
        for page in (SHOP, "https://kensho.example"):
            self.assertEqual(self.hanako.fetch(page, M.me)["headers"]["Vary"], "Origin")


if __name__ == "__main__":
    unittest.main()
