import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import HANAKO, HANAKO_ORDER, KAGEROU, KAGEROU_ORDER, orders  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


class TestZeroSlices(unittest.TestCase):
    def send(self, queue, item):
        """断られた割り勘は、列に並ばない"""
        try:
            m.order(queue, *item)
        except ValueError:
            pass

    # この 2 つだけだと、直す前でも通ってしまう
    def test_ordinary_night(self):
        queue, bills = [], {}
        for item in orders(1):
            m.order(queue, *item)
        m.settle(queue, bills)
        self.assertEqual(bills, {name: total // people for name, total, people in orders(1)})
        self.assertEqual(queue, [])

    def test_negative_is_refused(self):
        with self.assertRaises(ValueError):
            m.order([], KAGEROU, 48000, -1)

    # V2.2.1 0 人の割り勘が 1 件届いても、ほかの会の請求は、全部送られる
    def test_zero_people_does_not_stop_the_others(self):
        queue, bills = [], {}
        for item in [*orders(1)[:4], KAGEROU_ORDER, HANAKO_ORDER, *orders(1)[4:]]:
            self.send(queue, item)
        m.settle(queue, bills)
        self.assertEqual(bills[HANAKO], 6000)
        self.assertEqual(len([name for name in bills if name != KAGEROU]), 601)
        self.assertNotIn(KAGEROU, bills)

    # V2.2.1 1 人は、受け付ける
    def test_one_person(self):
        queue, bills = [], {}
        m.order(queue, "ひとりの会", 3000, 1)
        m.settle(queue, bills)
        self.assertEqual(bills, {"ひとりの会": 3000})


if __name__ == "__main__":
    unittest.main()
