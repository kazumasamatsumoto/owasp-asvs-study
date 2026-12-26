import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import Browser, GUESTS, HANAKO, Site, lobby_day  # noqa: E402

M = load(__file__)


class TestBackButton(unittest.TestCase):
    def test_member_sees_own_page(self):  # ログイン中は、自分のページが見える（直す前でも通る）
        body = Browser(Site(M)).go("POST", "/login", str(GUESTS.index(HANAKO)))
        self.assertIn(HANAKO["address"], body)

    def test_logout_works_on_server(self):  # ログアウトすると、サーバーの印は消える（直す前でも通る）
        r = lobby_day(M)
        self.assertEqual(r["sessions"], 0)
        self.assertIn("ログインしてください", r["reload"])

    def test_back_does_not_show_last_guest(self):  # 「戻る」を 1 回押しても、花子さんのページは出ない
        r = lobby_day(M)
        self.assertNotIn(HANAKO["address"], r["first"])
        self.assertIn("ログインしてください", r["first"])

    def test_back_shows_nobody(self):  # 押し続けても、だれのページも出ない
        self.assertEqual(lobby_day(M)["seen"], [])

    def test_no_store(self):  # V14.3.2 ブラウザに控えを残させない
        self.assertIn("no-store", M.trip_page(HANAKO)[0].get("Cache-Control", ""))


if __name__ == "__main__":
    unittest.main()
