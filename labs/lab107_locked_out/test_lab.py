import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import BIDDERS, LOCK_SECONDS, Site, post_bid, post_login  # noqa: E402

M = load(__file__)
PW = "hanako0815"


class TestLockedOut(unittest.TestCase):
    def setUp(self):
        self.site = Site()
        self.phone = {name: post_login(M, self.site, name, self.site.passwords[name], addr=f"198.51.100.{i}")[2] for i, name in enumerate(BIDDERS)}

    def wrong(self, user="hanako", times=5, **kw):
        return [post_login(M, self.site, user, f"wrong{i}", **kw)[0] for i in range(times)]

    def test_normal_login_and_bid(self):  # ふだんのログインと入札（直す前でも通る）
        status, sid, _ = post_login(M, self.site, "hanako", PW, self.phone["hanako"], "198.51.100.0")
        self.assertEqual((status, post_bid(self.site, sid, 31_000)), (200, 200))

    def test_owner_is_not_locked_out(self):  # V6.1.1 ほかの人が 5 回間違えても、本人の端末からは入れる
        self.assertEqual(self.wrong(), [401] * 5)
        self.assertEqual(post_login(M, self.site, "hanako", PW, self.phone["hanako"], "198.51.100.0")[0], 200)

    def test_all_bidders(self):  # 入札した 12 人とも、締め出されない
        for name in BIDDERS:
            self.wrong(name)
        got = [post_login(M, self.site, n, self.site.passwords[n], self.phone[n], f"198.51.100.{i}")[0] for i, n in enumerate(BIDDERS)]
        self.assertEqual(got, [200] * 12)

    def test_guessing_from_many_addresses(self):  # V6.3.1 IP アドレスを変えても、当て続けられない（直す前でも通る）
        for i in range(5):
            self.wrong(times=1, addr=f"203.0.113.{i}")
        self.assertEqual(post_login(M, self.site, "hanako", PW, addr="203.0.113.99")[0], 429)

    def test_made_up_marks(self):  # でたらめな印や、ほかの会員の印を付けても、本人の端末とは見なさない（直す前でも通る）
        for i in range(4):
            self.wrong(times=1, device=f"made-up-{i}", addr=f"203.0.113.{i}")
        self.wrong(times=1, device=self.phone["jiro"], addr="203.0.113.50")
        self.assertEqual(post_login(M, self.site, "hanako", PW, "made-up-9", "203.0.113.99")[0], 429)

    def test_known_phone_is_limited_too(self):  # 本人の端末（盗まれたときなど）でも、5 回まで（直す前でも通る）
        self.wrong(device=self.phone["hanako"], addr="198.51.100.0")
        self.assertEqual(post_login(M, self.site, "hanako", PW, self.phone["hanako"], "198.51.100.0")[0], 429)

    def test_lock_ends(self):  # 30 分たてば、はじめての端末からも入れる（直す前でも通る）
        self.wrong()
        self.site.now += LOCK_SECONDS
        self.assertEqual(post_login(M, self.site, "hanako", PW)[0], 200)


if __name__ == "__main__":
    unittest.main()
