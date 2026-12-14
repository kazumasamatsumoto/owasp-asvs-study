import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import check  # noqa: E402

M = load(__file__)


class TestCommonFindings(unittest.TestCase):
    def test_no_findings(self):  # 受け身の検査で、指摘が 0 件
        self.assertEqual(check.scan(M)["kinds"], [])

    def test_headers_on_every_response(self):  # V3.4.1・V3.4.3・V3.4.4（404 や 500 の応答にも付く）
        for path, params in [("/", {}), ("/nope", {}), ("/item", {"id": "abc"})]:
            status, headers, body = M.handle(path, params)
            for h in check.NEED:
                self.assertIn(h, headers, (path, h))

    def test_no_version(self):  # V13.4.6（版を出さない）
        status, headers, body = M.handle("/", {})
        self.assertNotRegex(headers.get("Server", ""), r"\d")

    def test_cookie_flags(self):  # V3.3.1・V3.3.2・V3.3.4
        status, headers, body = M.handle("/login", {})
        for flag in ("Secure", "HttpOnly", "SameSite"):
            self.assertIn(flag, headers["Set-Cookie"])

    def test_generic_error(self):  # V16.5.1（エラーで中の情報を返さない）
        status, headers, body = M.handle("/item", {"id": "abc"})
        self.assertEqual(status, 500)
        for word in ("Traceback", "ValueError", "invalid literal", "Python"):
            self.assertNotIn(word, body)

    def test_pages_still_work(self):
        self.assertEqual(M.handle("/item", {"id": "1"})[2], "ノート")
        self.assertEqual(M.handle("/nope", {})[0], 404)

    def test_checker_finds(self):  # 直す前のサイトに、検査が当たる所
        ex = {}
        exec((Path(__file__).with_name("exercise.py")).read_text(encoding="utf-8"), ex)
        app = type("App", (), {"handle": staticmethod(ex["handle"])})
        r = check.scan(app)
        self.assertEqual((r["hits"], len(r["kinds"])), (24, 8))
        self.assertEqual(r["kinds"][0][:2], ["中", "CWE-209"])


if __name__ == "__main__":
    unittest.main()
