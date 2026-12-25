import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
NEW = "atarashii-aikotoba-88"


class TestPasswordChange(unittest.TestCase):
    def setUp(self):
        self.store = _shop.Store()
        self.sid = self.store.login("hanako", _shop.OLD)

    def assert_unchanged(self):
        self.assertTrue(self.store.is_password("hanako", _shop.OLD))
        self.assertFalse(self.store.is_password("hanako", NEW))

    def test_hanako_can_change(self):  # V6.2.2 本人は変えられる
        M.change_password(self.store, self.sid, {"current": _shop.OLD, "new": NEW})
        self.assertTrue(self.store.is_password("hanako", NEW))
        self.assertFalse(self.store.is_password("hanako", _shop.OLD))
        self.assertIn(self.sid, self.store.sessions)

    def test_missing_current_is_refused(self):  # V6.2.3 今のパスワードを求める
        M.change_password(self.store, self.sid, {"new": NEW})
        self.assert_unchanged()

    def test_wrong_current_is_refused(self):
        for wrong in ("", "password", NEW):
            M.change_password(self.store, self.sid, {"current": wrong, "new": NEW})
            self.assert_unchanged()

    def test_refused_change_keeps_sessions_and_sends_nothing(self):
        other = self.store.login("hanako", _shop.OLD)
        M.change_password(self.store, self.sid, {"current": "password", "new": NEW})
        self.assertIn(other, self.store.sessions)
        self.assertEqual(self.store.mails, [])

    def test_other_sessions_end(self):  # V7.4.3 ほかの画面のログインを切る
        other = self.store.login("hanako", _shop.OLD)
        M.change_password(self.store, self.sid, {"current": _shop.OLD, "new": NEW})
        self.assertNotIn(other, self.store.sessions)

    def test_owner_is_notified(self):  # V6.3.7 本人に知らせる
        M.change_password(self.store, self.sid, {"current": _shop.OLD, "new": NEW})
        self.assertEqual([u for u, _ in self.store.mails], ["hanako"])

    def test_not_logged_in_is_refused(self):
        M.change_password(self.store, "unknown", {"current": _shop.OLD, "new": NEW})
        self.assert_unchanged()


if __name__ == "__main__":
    unittest.main()
