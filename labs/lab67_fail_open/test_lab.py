import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _gift  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestFailOpen(unittest.TestCase):
    def tearDown(self):
        _gift.state["down"] = False

    def test_enough_balance_is_sold(self):  # 残高が足りれば、これまでどおり買える
        self.assertEqual(M.order(3200, "1001")[0], 200)

    def test_short_or_unknown_card_is_refused(self):
        for card in ("1002", "9999"):
            with self.subTest(card=card):
                self.assertEqual(M.order(3200, card)[0], 402)

    def test_unreadable_number_is_not_sold(self):  # V16.5.3 わざとエラーを起こしても、売らない
        for card in ("あ", "", "²", "10-01"):
            with self.subTest(card=card):
                self.assertGreaterEqual(M.order(3200, card)[0], 400)

    def test_nothing_is_sold_while_checker_is_down(self):  # V16.5.3 係が止まった日も、確かめずに売らない
        _gift.state["down"] = True
        for card in ("1001", "1002"):
            with self.subTest(card=card):
                self.assertGreaterEqual(M.order(3200, card)[0], 400)


if __name__ == "__main__":
    unittest.main()
