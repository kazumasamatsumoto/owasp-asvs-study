import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _game import CANCEL, OK, PRICE, TIMEOUT, WRONG, buy, new_family  # noqa: E402

M = load(__file__)


class TestCancelBuys(unittest.TestCase):
    def setUp(self):
        self.family = new_family()

    def test_right_pin_buys(self):
        self.assertEqual(buy(M.approve, self.family, {"button": "enter", "pin": "4186"}), "買いました")
        self.assertEqual((self.family["boxes"], self.family["yen"]), (1, PRICE))

    def test_wrong_pin_does_not_buy(self):
        self.assertEqual(buy(M.approve, self.family, {"button": "enter", "pin": "0000"}), "買えませんでした")
        self.assertEqual(self.family["yen"], 0)

    def test_cancel_and_timeout_do_not_buy(self):  # V16.5.3 確かめられなかった時は、通さない
        for button in ("cancel", "timeout"):
            self.assertEqual(buy(M.approve, self.family, {"button": button}), "買えませんでした", button)
            self.assertEqual((self.family["boxes"], self.family["yen"]), (0, 0), button)

    def test_reason_is_returned_as_number(self):  # V15.3.5 「はい・いいえ」ではなく、番号のまま返す
        cases = (({"button": "enter", "pin": "4186"}, OK), ({"button": "enter", "pin": "1"}, WRONG),
                 ({"button": "cancel"}, CANCEL), ({"button": "timeout"}, TIMEOUT))
        for screen, want in cases:
            got = M.approve(screen, self.family)
            self.assertEqual(got, want)
            self.assertNotIsInstance(got, bool)


if __name__ == "__main__":
    unittest.main()
