import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import report  # noqa: E402

M = load(__file__)


class TestTickets(unittest.TestCase):
    def test_normal(self):
        status, _, body = M.App().handle("alice", "/ticket", {"id": "1"})
        self.assertEqual((status, body), (200, "請求書を再発行してください"))

    def test_others_ticket(self):  # V8.2.2（データごとの認可）
        self.assertNotEqual(M.App().handle("alice", "/ticket", {"id": "2"})[0], 200)

    def test_error(self):  # V16.5.1（エラーで中の情報を出さない）
        self.assertNotIn("tickets.py", M.App().handle("alice", "/ticket", {"id": "abc"})[2])

    def test_httponly(self):  # V3.3.4（HttpOnly）
        self.assertIn("HttpOnly", M.App().handle("alice", "/ticket", {"id": "1"})[1]["Set-Cookie"])

    def test_version(self):  # V13.4.6（版を出さない）
        self.assertNotIn("Server", M.App().handle("alice", "/ticket", {"id": "1"})[1])

    def test_report(self):  # 報告書：危険度と直す順番
        self.assertEqual([report.severity(f) for f in report.plan(report.FINDINGS)], ["高", "中", "低", "情報"])

    def test_retest_clean(self):  # 再診断：報告書の再現手順が 1 つも再現しない
        self.assertEqual([f["no"] for f in report.FINDINGS if report.reproduce(M.App(), f)], [])


if __name__ == "__main__":
    unittest.main()
