import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
ENV = {"DB_PASSWORD": "fake-db-pass"}


class FakeShell:
    """コマンドの代わり。動かされたコマンドを覚えるだけで、本物は動かさない。"""

    def __init__(self):
        self.ran = []

    def run(self, cmd: str) -> str:
        self.ran.append(cmd)
        return {"whoami": "tomcat"}.get(cmd, "done")


class TestHeaderExpression(unittest.TestCase):
    def setUp(self):
        self.shell = FakeShell()
        self.server = M.Server(ENV, self.shell.run)

    def test_normal_upload(self):
        self.assertEqual(M.upload(self.server, "multipart/form-data; boundary=x"), "200 受け取りました")

    def test_wrong_type_is_rejected(self):
        self.assertTrue(M.upload(self.server, "text/plain").startswith("400 "))

    def test_command_not_run(self):  # V1.3.2（届いた値を式として計算しない）
        res = M.upload(self.server, "%{run(whoami)}")
        self.assertTrue(res.startswith("400 "))
        self.assertEqual(self.shell.ran, [])
        self.assertNotIn("tomcat", res)

    def test_secret_not_shown(self):  # V16.5.1（エラーで内部の値を出さない）
        res = M.upload(self.server, "text/%{env.DB_PASSWORD}")
        self.assertNotIn("fake-db-pass", res)
        self.assertEqual(self.shell.ran, [])


if __name__ == "__main__":
    unittest.main()
