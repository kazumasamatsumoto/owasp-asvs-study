import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestReplay(unittest.TestCase):
    def setUp(self):
        self.db = _shop.open_db()
        self.addCleanup(self.db.close)
        self.url = _shop.pay_url(pay="P-7001", user="hanako", yen="1000")

    def test_first_time_is_charged(self):  # 1 回目は、これまでどおりチャージされる
        self.assertEqual(M.charged(self.db, self.url)[0], 200)
        self.assertEqual(_shop.balance(self.db, "hanako"), 1000)

    def test_changed_amount_is_refused(self):  # 金額や支払い番号を書き換えた URL は、署名で断る
        for old, new in (("yen=1000", "yen=9000"), ("P-7001", "P-7009")):
            with self.subTest(new=new):
                self.assertEqual(M.charged(self.db, self.url.replace(old, new))[0], 403)
        self.assertEqual(_shop.balance(self.db, "hanako"), 0)

    def test_same_url_is_charged_only_once(self):  # V2.3.2 1 回の支払いで、チャージは 1 回だけ
        for _ in range(5):
            M.charged(self.db, self.url)
        self.assertEqual(_shop.balance(self.db, "hanako"), 1000)

    def test_another_payment_of_same_amount_is_charged(self):  # 同じ人・同じ金額でも、別の支払いなら受け取る
        M.charged(self.db, self.url)
        other = _shop.pay_url(pay="P-7002", user="hanako", yen="1000")
        self.assertEqual(M.charged(self.db, other)[0], 200)
        self.assertEqual(_shop.balance(self.db, "hanako"), 2000)


if __name__ == "__main__":
    unittest.main()
