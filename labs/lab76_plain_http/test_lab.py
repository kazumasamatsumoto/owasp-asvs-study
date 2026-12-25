import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _cafe import Browser, Wifi  # noqa: E402
from _shop import SID  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
LOGIN = "email=hanako@example.com&password=hana-cake-2026"


class TestPlainHttp(unittest.TestCase):
    def setUp(self):
        self.wifi = Wifi()
        self.browser = Browser(M.serve, self.wifi)

    def login(self, url="http://cake.example/login"):
        self.browser.open(url)
        return self.browser.submit(LOGIN)

    def test_login_still_works(self):  # 花子さんは、これまでどおり使える
        self.assertEqual(self.login().body, "こんにちは、花子さん")
        self.assertEqual(self.browser.open("https://cake.example/mypage").body, "花子さんのマイページ")

    def test_password_is_not_readable(self):  # V12.2.1 http で開き始めても、パスワードは読めない
        self.login()
        self.assertFalse(self.wifi.can_read("hana-cake-2026"))

    def test_plain_http_shows_no_page(self):  # V12.2.1 http では画面を出さず、https に案内する
        self.assertEqual(self.browser.open("http://cake.example/login").body, "ログインの画面")
        self.assertEqual(self.browser.trail[0][2], 301)
        self.assertEqual(self.browser.url, "https://cake.example/login")

    def test_session_cookie_is_secure(self):  # V3.3.1 ログインの印には Secure
        self.login("https://cake.example/login")
        self.assertTrue(all(secure for _, secure in self.browser.cookies.values()))
        self.assertTrue(all(name.startswith(("__Host-", "__Secure-")) for name in self.browser.cookies))

    def test_http_link_does_not_leak_session(self):  # V3.3.1 あとで http のリンクを開いても、印は読めない
        self.login("https://cake.example/login")
        self.browser.open("http://cake.example/cakes")
        self.assertFalse(self.wifi.can_read(SID))

    def test_second_visit_starts_with_https(self):  # V3.4.1 2 回目からは、http を 1 度も使わない
        self.login("https://cake.example/login")
        before = len(self.browser.trail)
        self.browser.open("http://cake.example/cakes")
        self.assertEqual(self.browser.trail[before:], [("GET", "https://cake.example/cakes", 200)])


if __name__ == "__main__":
    unittest.main()
