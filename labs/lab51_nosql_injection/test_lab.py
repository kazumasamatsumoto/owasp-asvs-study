import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


class TestNoSQLInjection(unittest.TestCase):
    def test_lookup_own_order(self):  # 正しい注文番号と電話番号なら、今までどおり見られる
        r = M.lookup_order({"order_no": "A-1003", "phone": "07000003333"})
        self.assertEqual(r["status"], 200)
        self.assertEqual(r["order"]["order_no"], "A-1003")

    def test_wrong_phone(self):  # 電話番号が違えば見られない
        r = M.lookup_order({"order_no": "A-1001", "phone": "07000003333"})
        self.assertNotEqual(r["status"], 200)

    def test_operator_ne(self):  # V1.2.4 {"$ne": ""} で、電話番号を知らずに他人の注文を見られない
        for body in (
            {"order_no": "A-1001", "phone": {"$ne": ""}},
            {"order_no": {"$gt": ""}, "phone": {"$ne": ""}},
        ):
            with self.subTest(body=body):
                self.assertNotEqual(M.lookup_order(body)["status"], 200)

    def test_operator_regex(self):  # V1.2.4 {"$regex": "^0"} で、電話番号を 1 文字ずつ当てられない
        r = M.lookup_order({"order_no": "A-1002", "phone": {"$regex": "^0"}})
        self.assertNotEqual(r["status"], 200)

    def test_operator_string_is_literal(self):  # V2.2.1 文字列の "^0" は、ただの文字として比べる
        r = M.lookup_order({"order_no": "A-1002", "phone": "^0"})
        self.assertEqual(r["status"], 404)


if __name__ == "__main__":
    unittest.main()
