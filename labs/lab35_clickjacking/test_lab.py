import importlib.util
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from _target import load  # noqa: E402

M = load(__file__)
_spec = importlib.util.spec_from_file_location("lab35_browser", HERE / "browser.py")
B = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(B)

TRAP = "https://prize.example"  # よそのサイト（作り物）


class TestClickjacking(unittest.TestCase):
    def test_trap_cannot_frame(self):  # V3.4.6
        app = M.App()
        r = B.visit_trap(app, "alice", TRAP)
        self.assertFalse(r["framed"])
        self.assertFalse(r["deleted"])

    def test_frame_ancestors_used(self):  # V3.4.6（X-Frame-Options だけに頼らない）
        h = M.App().settings_page("alice")["headers"]
        self.assertIn("frame-ancestors", h.get("Content-Security-Policy", ""))
        self.assertNotIn("*", h["Content-Security-Policy"])

    def test_normal_use(self):
        app = M.App()
        page = app.settings_page("alice")
        self.assertEqual(page["buttons"][0]["label"], "アカウントを削除")
        app.press("alice", "delete")
        self.assertIn("alice", app.deleted)


if __name__ == "__main__":
    unittest.main()
