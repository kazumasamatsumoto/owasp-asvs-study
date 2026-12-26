import sys
import unittest
from datetime import date, datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _ryokan import BEFORE, HANAKO, month, opens  # noqa: E402

M = load(__file__)


class TestFiveFingers(unittest.TestCase):
    def test_own_nights(self):  # 着いた夜も、最後の夜も、帰る日の朝も開く（惜しい直し方は、ここで落ちる）
        for now in (datetime(2027, 1, 10, 23), datetime(2027, 1, 11, 23), datetime(2027, 1, 12, 10)):
            self.assertTrue(opens(M, BEFORE, now), now)

    def test_not_after_leaving(self):  # V8.2.2 帰った日の夜は、開かない（花子さんが寝ている）
        self.assertFalse(opens(M, BEFORE, datetime(2027, 1, 12, 23)))
        self.assertTrue(opens(M, HANAKO, datetime(2027, 1, 12, 23)))

    def test_one_night(self):  # いちばん小さい場合。1 泊なら、夜は 1 つ
        self.assertEqual(M.nights(date(2027, 1, 31), date(2027, 2, 1)), [date(2027, 1, 31)])

    def test_whole_month(self):  # V8.2.2 1 か月の全部の部屋で、自分の夜だけ開く
        self.assertEqual({k: len(v) for k, v in month(M).items()}, {"intruded": 0, "free": 0, "locked_out": 0})


if __name__ == "__main__":
    unittest.main()
