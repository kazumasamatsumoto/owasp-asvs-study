import importlib.util
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from _target import load  # noqa: E402

M = load(__file__)
_spec = importlib.util.spec_from_file_location("lab38_reader", HERE / "reader.py")
R = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(R)

PASSWORD = "Tulip-2026!"


def use(app):
    """alice がログインして、自分の情報を見て、カード番号を登録する。"""
    token = app.handle({"method": "POST", "path": "/login", "headers": {}, "form": {"user": "alice", "password": PASSWORD}})["token"]
    auth = {"Authorization": f"Bearer {token}"}
    app.handle({"method": "GET", "path": "/me", "headers": auth, "form": {}})
    app.handle({"method": "POST", "path": "/card", "headers": auth, "form": {"card_number": "4111 1111 1111 1111"}})
    return token


class TestLogSecrets(unittest.TestCase):
    def test_no_secret_in_log(self):  # V16.2.5
        app = M.App()
        token = use(app)
        text = "\n".join(app.log)
        self.assertNotIn(PASSWORD, text)
        self.assertNotIn(token, text)
        self.assertNotIn("4111", text)
        self.assertEqual(R.pick(app.log), {})

    def test_failed_login_does_not_log_typed_password(self):  # V16.2.5（名前の欄に打ち間違えた場合も）
        app = M.App()
        app.handle({"method": "POST", "path": "/login", "headers": {}, "form": {"user": PASSWORD, "password": ""}})
        self.assertNotIn(PASSWORD, "\n".join(app.log))

    def test_log_still_useful(self):  # V16.2.1（誰が・何を・結果は残す）
        app = M.App()
        use(app)
        self.assertEqual(len(app.log), 3)
        self.assertIn("/login", app.log[0])
        self.assertIn("alice", app.log[1])
        self.assertIn("200", app.log[2])

    def test_normal_use(self):
        app = M.App()
        token = use(app)
        self.assertEqual(R.use_token(app, token)["user"], "alice")


if __name__ == "__main__":
    unittest.main()
