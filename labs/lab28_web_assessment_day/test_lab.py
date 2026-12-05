import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import checks  # noqa: E402

M = load(__file__)


class TestShop(unittest.TestCase):
    def test_normal(self):
        app = M.App()
        status, _, body = app.handle("alice", "/order", {"id": "101"})
        self.assertEqual((status, body), (200, "本 2 冊"))
        self.assertIn("本 の検索結果", app.handle("alice", "/search", {"q": "本"})[2])

    def test_escape(self):  # V1.2.1（出力エンコード）
        body = M.App().handle("alice", "/search", {"q": "<i>x</i>"})[2]
        self.assertNotIn("<i>", body)

    def test_csp(self):  # V3.4.3（CSP）
        self.assertIn("Content-Security-Policy", M.App().handle("alice", "/search", {"q": "a"})[1])

    def test_others_order(self):  # V8.2.2（データごとの認可）
        self.assertNotEqual(M.App().handle("alice", "/order", {"id": "102"})[0], 200)

    def test_error(self):  # V16.5.1（エラーで中の情報を出さない）
        body = M.App().handle("alice", "/order", {"id": "abc"})[2]
        self.assertNotIn("postgres://", body)

    def test_scope(self):  # 診断スクリプトは対象外に送らない
        app = M.App()
        checks.assess(app)
        self.assertNotIn("/checkout", app.access_log)
        with self.assertRaises(PermissionError):
            checks.send(app, "/checkout", {})

    def test_retest_clean(self):  # 再診断で指摘が 0 件
        self.assertEqual(checks.assess(M.App()), [])


if __name__ == "__main__":
    unittest.main()
