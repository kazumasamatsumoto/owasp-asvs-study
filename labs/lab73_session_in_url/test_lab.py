import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
GUEST = _shop.cake_page(None)


class TestSessionInUrl(unittest.TestCase):
    def setUp(self):
        self.store = _shop.Store()
        self.reply = M.login(self.store, "hanako")
        self.url = self.reply["Location"]
        self.sid = next(iter(self.store.sessions))

    def test_hanako_stays_logged_in(self):
        page = M.show(self.store, self.url, _shop.browser_cookie(self.reply))
        self.assertEqual(page, _shop.cake_page("hanako"))

    def test_url_does_not_carry_sid(self):  # V14.2.1 URL に印を入れない（ログにも残らない）
        self.assertNotIn(self.sid, self.url)
        self.assertNotIn(self.sid, _shop.access_log(self.url))

    def test_shared_link_opens_as_guest(self):  # リンクは使えるが、花子さんにはならない
        self.assertEqual(_shop.read_query(self.url)["id"], "7")
        self.assertEqual(M.show(self.store, self.url, ""), GUEST)

    def test_friend_stays_friend(self):
        taro = _shop.browser_cookie(M.login(self.store, "taro"))
        self.assertEqual(M.show(self.store, self.url, taro), _shop.cake_page("taro"))

    def test_sid_in_url_is_not_accepted(self):  # URL に書かれた印は、もう受け付けない
        self.assertEqual(M.show(self.store, f"/cake?id=7&sid={self.sid}", ""), GUEST)

    def test_cookie_attributes(self):
        attrs = {a.strip().lower() for a in self.reply.get("Set-Cookie", "").split(";")[1:]}
        self.assertLessEqual({"httponly", "secure"}, attrs)

    def test_unknown_sid_is_guest(self):
        self.assertEqual(M.show(self.store, "/cake?id=7", "sid=unknown"), GUEST)


if __name__ == "__main__":
    unittest.main()
