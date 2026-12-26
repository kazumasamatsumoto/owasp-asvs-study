import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import CONTRACTS, HANAKO, SENT, reissue, right_form, wrong_form  # noqa: E402

M = load(__file__)


class TestEarlyExit(unittest.TestCase):
    def test_owner_gets_new_sim(self):
        self.assertTrue(all(reissue(M.refuse_reason, right_form(n)) == SENT for n in CONTRACTS))

    def test_unknown_number_is_refused(self):  # この 2 つだけだと、直す前でも通ってしまう
        self.assertEqual(reissue(M.refuse_reason, wrong_form("090-0000-xxxx")), "この番号の契約は ありません")

    # V2.3.1 確かめを 1 つも飛ばさない：1 つだけ間違えた申し込みを、確かめの数だけ試す
    def test_only_birthday_is_wrong(self):
        log = []
        form = {**right_form(HANAKO), "birthday": "2000-01-31"}
        self.assertEqual(reissue(M.refuse_reason, form, log), "生年月日が 違います")
        self.assertEqual(log, ["生年月日が 違います"])

    def test_only_pin_is_wrong(self):
        form = {**right_form(HANAKO), "pin": "0000"}
        self.assertEqual(reissue(M.refuse_reason, form), "暗証番号が 違います")

    def test_phone_number_alone_is_not_enough(self):
        self.assertEqual([n for n in CONTRACTS if reissue(M.refuse_reason, wrong_form(n)) == SENT], [])


if __name__ == "__main__":
    unittest.main()
