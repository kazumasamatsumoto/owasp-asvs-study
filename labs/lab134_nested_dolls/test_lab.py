import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _board import NOTICE, Board, make_board, open_page  # noqa: E402

M = load(__file__)


class TestNestedDolls(unittest.TestCase):
    def test_replies_keep_their_order(self):  # これまでどおり、返信は元の書き込みのすぐ下に出る
        b = Board()
        top = b.write("学校", "A")
        b1 = b.write("母", "B", to=top)
        b.write("父", "D", to=top)
        b.write("姉", "C", to=b1)
        self.assertEqual(open_page(M, b)["rows"], [(0, "A"), (1, "B"), (2, "C"), (1, "D")])

    def test_ordinary_board_opens(self):
        page = open_page(M, make_board(20))
        self.assertEqual((page["status"], len(page["rows"])), (200, 23))

    def test_a_long_thread_does_not_break_the_page(self):  # V15.2.2 長い返信で、ページごと止まらない
        page = open_page(M, make_board(1000))
        self.assertEqual(page["status"], 200)
        self.assertIn((0, NOTICE), page["rows"])
        self.assertEqual(len(page["rows"]), 1003)

    def test_a_far_longer_thread_too(self):  # V15.2.2 上限を上げただけでは、ここで止まる
        self.assertEqual(open_page(M, make_board(100_000))["status"], 200)


if __name__ == "__main__":
    unittest.main()
