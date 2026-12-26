import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _company import ACCOUNTS, HANAKO, STAFF, TARO, TARO_ACCOUNT, send, shared, wrong  # noqa: E402

M = load(__file__)


class TestUnwipedBoard(unittest.TestCase):
    def test_registered_people_are_paid(self):  # これだけだと、直す前でも通ってしまう
        staff = [p for p in STAFF if p["id"] in ACCOUNTS]
        result = send(M.make_transfers(staff, ACCOUNTS))
        self.assertEqual(len(result["sent"]), len(staff))
        self.assertEqual(wrong(result["sent"]), [])

    # V16.5.3 口座が無い時は、振り込まずに止まる：口座のある人の、すぐ後ろに並べて試す
    def test_person_without_account_after_taro(self):
        result = send(M.make_transfers([TARO, HANAKO], ACCOUNTS))
        self.assertEqual(result["sent"], [("太郎", TARO_ACCOUNT, TARO["pay"])])
        self.assertEqual(result["held"], [("花子", None, HANAKO["pay"])])

    def test_two_in_a_row_and_first(self):
        kai = {"id": 999, "name": "新人", "pay": 200000}
        result = send(M.make_transfers([kai, TARO, HANAKO, kai], ACCOUNTS))
        self.assertEqual([t[0] for t in result["held"]], ["新人", "花子", "新人"])

    def test_nobody_gets_another_persons_pay(self):
        result = send(M.make_transfers(STAFF, ACCOUNTS))
        self.assertEqual(wrong(result["sent"]), [])
        self.assertEqual(shared(result["sent"]), [])
        self.assertEqual(len(result["held"]), len(STAFF) - len(ACCOUNTS))


if __name__ == "__main__":
    unittest.main()
