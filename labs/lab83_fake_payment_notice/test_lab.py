import hashlib
import hmac
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _shop import KEY, PaymentCompany, new_shop, state  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestPaymentNotice(unittest.TestCase):
    def setUp(self):
        self.db = new_shop()
        self.addCleanup(self.db.close)
        self.company = PaymentCompany()

    def test_real_notice(self):  # 本物の知らせなら、今までどおり発送する
        self.assertEqual(M.notice(self.db, *self.company.pay(101, 1200))[0], 200)
        self.assertEqual(state(self.db, 101), "発送しました")

    def test_fake_notice(self):  # V4.1.5 自分で書いた知らせでは、発送しない
        body = json.dumps({"order": 102, "yen": 30000, "status": "paid"})
        for sign in ("", "0" * 64, "にせもの"):
            self.assertEqual(M.notice(self.db, body, sign)[0], 403)
        self.assertEqual(state(self.db, 102), "支払い待ち")

    def test_changed_notice(self):  # 本物の知らせの注文番号を書き換えても、発送しない
        body, sign = self.company.pay(101, 1200)
        self.assertEqual(M.notice(self.db, body.replace("101", "102"), sign)[0], 403)
        self.assertEqual(state(self.db, 102), "支払い待ち")

    def test_wrong_yen(self):  # 署名が本物でも、払った金額が足りなければ、発送しない
        self.assertEqual(M.notice(self.db, *self.company.pay(102, 1))[0], 400)
        self.assertEqual(state(self.db, 102), "支払い待ち")

    def test_not_paid(self):  # 支払いに失敗した知らせでは、発送しない
        body = json.dumps({"order": 102, "yen": 30000, "status": "failed"})
        sign = hmac.new(KEY, body.encode(), hashlib.sha256).hexdigest()
        self.assertEqual(M.notice(self.db, body, sign), (200, "まだ発送しません"))
        self.assertEqual(state(self.db, 102), "支払い待ち")


if __name__ == "__main__":
    unittest.main()
