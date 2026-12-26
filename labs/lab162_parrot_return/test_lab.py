import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import KAGEROU, PRESSES, ROOMS, guests, new_inn, waiting  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


def staying(inn):
    return sum(b["state"] == "予約中" for b in inn.bookings)


class TestParrotReturn(unittest.TestCase):
    def full(self):
        """花火大会の夜。カゲロウさんの予約で、ちょうど満室"""
        inn = new_inn()
        for name in guests():
            m.book(inn, name)
        return inn, m.book(inn, KAGEROU)

    # この 3 つだけだと、直す前でも通ってしまう
    def test_full_house_is_refused(self):
        inn, _ = self.full()
        with self.assertRaises(ValueError):
            m.book(inn, "次の人")

    def test_cancel_once_opens_one_room(self):
        inn, number = self.full()
        m.cancel(inn, number, KAGEROU)
        m.book(inn, "次の人")
        self.assertEqual(staying(inn), ROOMS)
        with self.assertRaises(ValueError):
            m.book(inn, "その次の人")

    def test_other_persons_booking_is_refused(self):
        inn, _ = self.full()
        with self.assertRaises(ValueError):
            m.cancel(inn, 0, KAGEROU)

    # V2.3.4 同じ予約を何回取り消しても、部屋の数より多くは、予約できない
    def test_cancel_many_times_does_not_overbook(self):
        inn, number = self.full()
        for _ in range(PRESSES):
            try:
                m.cancel(inn, number, KAGEROU)
            except ValueError:
                pass
        for name in waiting():
            try:
                m.book(inn, name)
            except ValueError:
                pass
        self.assertEqual(staying(inn), ROOMS)


if __name__ == "__main__":
    unittest.main()
