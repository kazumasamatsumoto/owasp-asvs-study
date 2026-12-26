import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _town import NORMAL, START, WRONG, shopping  # noqa: E402

M = load(__file__)


class TestPurpleYen(unittest.TestCase):
    # この 2 つだけだと、直す前でも通ってしまう
    def test_normal_payments(self):
        for balance, text in NORMAL:
            if int(text) > balance:
                with self.assertRaises(ValueError):
                    M.pay(balance, text)
            else:
                self.assertEqual(M.pay(balance, text), balance - int(text))
        self.assertEqual(M.pay(500, "500"), 0)

    def test_wrong_amounts_are_refused(self):
        for text in WRONG:
            with self.assertRaises(ValueError, msg=text):
                M.pay(START, text)

    # V2.2.1 許される値だけを通す
    def test_not_a_number_is_refused(self):
        for text in ["nan", "NaN", "NAN", "+nan", "-nan", " nan ", "nan\n"]:
            with self.assertRaises(ValueError, msg=repr(text)):
                M.pay(START, text)

    def test_cannot_spend_more_than_the_balance(self):
        for text in ["nan", "NaN", "-nan"]:
            _, got = shopping(M.pay, text)
            self.assertLessEqual(sum(yen for _, yen in got), START)


if __name__ == "__main__":
    unittest.main()
