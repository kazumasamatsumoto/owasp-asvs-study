import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _gate import CARDS, HANAKO, LOST, touch  # noqa: E402

M = load(__file__)
OPEN, CLOSED = "どうぞ お入りください", "このカードは 使えません"


class TestSamePaper(unittest.TestCase):
    def setUp(self):
        self.stopped = []

    def test_card_opens_before_it_is_stopped(self):
        self.assertEqual(touch(M.can_open, self.stopped, HANAKO), OPEN)

    def test_small_number_is_stopped(self):  # 小さい番号だけで試すと、直す前でも通ってしまう
        M.stop_card(self.stopped, "7")
        self.assertEqual(touch(M.can_open, self.stopped, "7"), CLOSED)

    def test_every_lost_card_is_stopped(self):  # V15.3.5 番号の中身で比べる
        for text in LOST:
            self.assertEqual(M.stop_card(self.stopped, text), "停止しました")
        self.assertEqual([t for t in LOST if touch(M.can_open, self.stopped, t) == OPEN], [])

    def test_other_cards_still_open(self):  # 止めていない人は、入れる
        for text in LOST:
            M.stop_card(self.stopped, text)
        others = [str(n) for n in range(1, CARDS + 1) if str(n) not in LOST]
        self.assertTrue(all(touch(M.can_open, self.stopped, t) == OPEN for t in others))


if __name__ == "__main__":
    unittest.main()
