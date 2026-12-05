import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import scanner  # noqa: E402

M = load(__file__)


class TestBlog(unittest.TestCase):
    def test_normal(self):
        app = M.App()
        self.assertEqual(app.handle("alice", "/post", {"id": "1"})[:3:2], (200, "<h1>はじめての記事</h1>"))
        self.assertIn("cat の検索結果", app.handle("alice", "/search", {"q": "cat"})[2])
        self.assertEqual(app.handle("bob", "/post", {"id": "2"})[0], 200)  # 持ち主は自分の下書きを見られる
        self.assertEqual(app.handle("admin", "/admin", {})[0], 200)

    def test_escape(self):  # V1.2.1（出力エンコード）
        self.assertNotIn("<i>", M.App().handle("alice", "/search", {"q": "<i>x</i>"})[2])

    def test_sql(self):  # V1.2.4（パラメータ化したクエリ）
        status, _, body = M.App().handle("alice", "/post", {"id": "1 OR 1=1"})
        self.assertNotEqual(status, 200)
        self.assertNotIn("Error", M.App().handle("alice", "/post", {"id": "'"})[2])

    def test_csp(self):  # V3.4.3（CSP）
        self.assertIn("Content-Security-Policy", M.App().handle("alice", "/", {})[1])

    def test_others_draft(self):  # V8.2.2（データごとの認可）— スキャナでは見つからない
        self.assertNotEqual(M.App().handle("alice", "/post", {"id": "2"})[0], 200)

    def test_admin(self):  # V8.2.1（機能ごとの認可）— リンクが無いのでスキャナは巡回しない
        self.assertNotEqual(M.App().handle("alice", "/admin", {})[0], 200)

    def test_scanner_reach(self):  # スキャナはリンクをたどれる所しか見ない
        urls = scanner.spider(M.App())
        self.assertEqual(urls, ["/", "/search?q=cat", "/post?id=1"])

    def test_rescan_clean(self):  # 再スキャンで警告が 0 件
        self.assertEqual(scanner.scan(M.App())["alerts"], [])


if __name__ == "__main__":
    unittest.main()
