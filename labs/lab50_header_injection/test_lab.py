import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _http import read_headers, to_bytes  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)

ATTACK = "ja\r\nSet-Cookie: session=evil-0001"


def received(params):
    status, headers = M.switch_language(params)
    return status, read_headers(to_bytes(status, headers))


class TestHeaderInjection(unittest.TestCase):
    def test_switch_language(self):  # ふつうの切り替えは、今までどおり
        for lang in ("ja", "en"):
            with self.subTest(lang=lang):
                status, headers = received({"lang": lang})
                self.assertEqual(status, 302)
                self.assertIn(("Set-Cookie", f"lang={lang}; Path=/"), headers)
                self.assertIn(("Location", "/home"), headers)

    def test_no_line_breaks_in_headers(self):  # V1.2.1 ヘッダの値に CR や LF を入れない
        for value in (ATTACK, "ja\nX-Evil: 1", "ja\rX-Evil: 1"):
            with self.subTest(value=value):
                _, headers = M.switch_language({"lang": value})
                for name, v in headers:
                    self.assertNotIn("\r", v)
                    self.assertNotIn("\n", v)

    def test_cannot_add_cookie(self):  # 攻撃者のセッションの Cookie を足せない
        _, headers = received({"lang": ATTACK})
        self.assertEqual([v for n, v in headers if n == "Set-Cookie" and "session=" in v], [])
        self.assertEqual(len(headers), 2)

    def test_unknown_language(self):  # V2.2.1 決めた値のほかは受け付けない
        _, headers = received({"lang": "fr"})
        self.assertIn(("Set-Cookie", "lang=ja; Path=/"), headers)


if __name__ == "__main__":
    unittest.main()
