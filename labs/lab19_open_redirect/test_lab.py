import sys
import unittest
from pathlib import Path
from urllib.parse import urljoin, urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
SITE = "https://shop.example/login"


def lands(next_url: str) -> str:
    """ブラウザが行き着くホスト名（\\ は / として扱う）。"""
    loc = M.after_login(next_url).replace("\\", "/")
    return urlsplit(urljoin(SITE, loc)).hostname


class TestOpenRedirect(unittest.TestCase):
    def test_inside_paths_kept(self):
        self.assertEqual(M.after_login("/mypage"), "/mypage")
        self.assertEqual(M.after_login("/orders?id=3#top"), "/orders?id=3#top")
        self.assertEqual(M.after_login(""), "/")

    def test_absolute_url_rejected(self):  # V3.7.2
        self.assertEqual(lands("https://evil.example/login"), "shop.example")
        self.assertEqual(lands("http://shop.example.evil.example/"), "shop.example")

    def test_scheme_relative_rejected(self):
        self.assertEqual(lands("//evil.example/login"), "shop.example")

    def test_backslash_rejected(self):
        self.assertEqual(lands("/\\evil.example"), "shop.example")

    def test_other_schemes_rejected(self):
        self.assertEqual(M.after_login("javascript:alert(1)"), "/")
        self.assertEqual(M.after_login("evil.example"), "/")

    def test_control_chars_rejected(self):
        self.assertEqual(M.after_login("/\t/evil.example"), "/")
        self.assertEqual(M.after_login("/ok\r\nSet-Cookie: a=b"), "/")


if __name__ == "__main__":
    unittest.main()
