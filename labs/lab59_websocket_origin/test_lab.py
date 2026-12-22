import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _chat import Browser, Chat  # noqa: E402

M = load(__file__)
SHOP = "https://shop.example"


class TestWebSocketOrigin(unittest.TestCase):
    def setUp(self):
        self.chat = Chat(M.connect)
        self.hanako = Browser("sid-hanako")

    def test_shop_page_can_chat(self):  # お店の画面からは、これまでどおり使える
        res = self.hanako.open_chat(SHOP, self.chat, "ありがとう")
        self.assertEqual(res["status"], 101)
        self.assertEqual(len(res["got"]), 2)
        self.assertEqual(res["history"][-1], "花子：ありがとう")

    def test_other_sites_cannot_connect(self):  # V4.4.2 別のサイト・似た名前のサイトからは、つながらない
        for page in ("https://uranai.example", "https://shop.example.uranai.example", "https://uranai-shop.example", "http://shop.example", "null"):
            with self.subTest(page=page):
                res = self.hanako.open_chat(page, self.chat, "届け先を変えてください")
                self.assertEqual(res["status"], 403)
                self.assertEqual(res["got"], [])
                self.assertEqual(len(res["history"]), 2)

    def test_missing_origin_is_refused(self):  # V4.4.2 Origin が無いときも断る
        self.assertEqual(M.connect({"Cookie": "sid-hanako"})["status"], 403)

    def test_login_is_still_required(self):  # Origin が正しくても、ログインしていなければ断る
        self.assertEqual(Browser(None).open_chat(SHOP, self.chat)["status"], 401)


if __name__ == "__main__":
    unittest.main()
