import importlib.util
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from _target import load  # noqa: E402

M = load(__file__)
_spec = importlib.util.spec_from_file_location("lab41_audit", HERE / "audit.py")
A = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(A)

FAKE = "2026-12-16 10:00:02 login ok user=admin"


class TestLogInjection(unittest.TestCase):
    def attack(self, sep: str):
        app = M.App()
        app.login("alice", "Tulip-2026!")
        app.login(f"mallory{sep}{FAKE}", "x")  # 名前の欄に、改行と偽の 1 行を入れる
        return app

    def test_newline_does_not_forge_a_line(self):  # V16.4.1
        app = self.attack("\n")
        self.assertEqual(len(app.log.splitlines()), 2)
        self.assertEqual(A.logins(app.log), ["2026-12-16 10:00:01 alice"])

    def test_other_line_breaks(self):  # V16.4.1（\r や、ほかの改行の文字でも）
        for sep in ["\r", "\r\n", " ", "\x85", "\x0b"]:
            with self.subTest(sep=repr(sep)):
                app = self.attack(sep)
                self.assertEqual(len(app.log.splitlines()), 2)
                self.assertNotIn("admin", " ".join(A.logins(app.log)))

    def test_failed_attempt_is_still_logged(self):  # V16.2.1（失敗も、誰の名前で来たかも残す）
        app = self.attack("\n")
        t, r, u = A.read(app.log)[1]
        self.assertEqual(r, "failed")
        self.assertTrue(u.startswith("mallory"))

    def test_normal_use(self):
        app = M.App()
        self.assertTrue(app.login("alice", "Tulip-2026!"))
        self.assertFalse(app.login("alice", "wrong"))
        self.assertEqual(A.read(app.log), [("2026-12-16 10:00:01", "ok", "alice"), ("2026-12-16 10:00:02", "failed", "alice")])


if __name__ == "__main__":
    unittest.main()
