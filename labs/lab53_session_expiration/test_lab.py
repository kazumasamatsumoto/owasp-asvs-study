import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _site import Store  # noqa: E402

M = load(__file__)
MIN = 60
HOUR = 60 * MIN
DAY = 24 * HOUR


class TestSessionExpiration(unittest.TestCase):
    def setUp(self):
        self.store = Store()
        self.sid = self.store.login("山田 花子", now=0)

    def test_normal_use(self):  # ログインしてすぐは、今までどおり使える
        self.assertEqual(M.current_user(self.store, self.sid, now=5 * MIN), "山田 花子")

    def test_logout_clears_cookie(self):  # ログアウトでブラウザの Cookie も消す
        self.assertIn("Max-Age=0", M.logout(self.store, self.sid)["Set-Cookie"])

    def test_sid_dead_after_logout(self):  # V7.4.1 ログアウトの後は、控えておいた同じ sid でも通らない
        M.logout(self.store, self.sid)
        self.assertIsNone(M.current_user(self.store, self.sid, now=1 * MIN))

    def test_other_sessions_survive_logout(self):  # ほかの人のログインは消さない
        other = self.store.login("佐藤 一郎", now=0)
        M.logout(self.store, self.sid)
        self.assertEqual(M.current_user(self.store, other, now=1 * MIN), "佐藤 一郎")

    def test_idle_timeout(self):  # V7.3.1 長く何もしていない sid は通らない
        self.assertIsNone(M.current_user(self.store, self.sid, now=3 * DAY))

    def test_activity_keeps_session(self):  # 操作を続けていれば、短い間は続けて使える
        for t in range(10, 121, 10):
            self.assertEqual(M.current_user(self.store, self.sid, now=t * MIN), "山田 花子")

    def test_absolute_timeout(self):  # V7.3.2 操作を続けても、ログインから長くたてば通らない
        t = 0
        while t < 9 * HOUR:
            t += 20 * MIN
            last = M.current_user(self.store, self.sid, now=t)
        self.assertIsNone(last)


if __name__ == "__main__":
    unittest.main()
