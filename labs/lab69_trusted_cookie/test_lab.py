import base64
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


def sent(set_cookie: str) -> str:
    """ブラウザが次から送ってくる形（remember=値 だけ）。"""
    return set_cookie.split(";")[0]


class TestTrustedCookie(unittest.TestCase):
    def setUp(self):
        self.store = _shop.Store()
        self.taro = sent(M.remember(self.store, "taro"))

    def test_own_page_opens(self):  # もらった Cookie のままなら、これまでどおり自分のページが開く
        self.assertEqual(M.mypage(self.store, self.taro), (200, _shop.USERS["taro"]))

    def test_each_member_gets_own_page(self):
        hanako = sent(M.remember(self.store, "hanako"))
        self.assertEqual(M.mypage(self.store, hanako), (200, _shop.USERS["hanako"]))
        self.assertEqual(M.mypage(self.store, self.taro), (200, _shop.USERS["taro"]))

    def test_no_cookie_is_refused(self):
        self.assertEqual(M.mypage(self.store, "")[0], 401)

    def test_name_in_cookie_is_refused(self):  # 名前や、名前を Base64 にしただけの値では開かない
        M.remember(self.store, "hanako")
        for value in ("hanako", "taro", base64.b64encode(b"hanako").decode()):
            with self.subTest(value=value):
                self.assertEqual(M.mypage(self.store, f"remember={value}")[0], 401)

    def test_value_is_new_and_long(self):  # V7.2.3 毎回新しく、128 ビット以上（英数字で 22 文字以上）
        values = {sent(M.remember(self.store, "taro")).split("=", 1)[1] for _ in range(20)}
        self.assertEqual(len(values), 20)
        self.assertGreaterEqual(min(map(len, values)), 22)


if __name__ == "__main__":
    unittest.main()
