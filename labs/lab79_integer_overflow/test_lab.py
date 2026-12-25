import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _shop import Shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestIntegerOverflow(unittest.TestCase):
    def setUp(self):
        self.shop = Shop()

    def test_huge_count_is_refused(self):  # V1.4.2・V2.2.1 桁があふれる枚数を断る
        for count in (4_294_968, 3_000_000, 2**32, 11):
            with self.subTest(count=count):
                self.assertEqual(M.exchange(self.shop, "taro", count)[0], 400)
                self.assertEqual(self.shop.points["taro"], 800)
                self.assertEqual(self.shop.gifts["taro"], 0)

    def test_total_never_wraps(self):  # V1.4.2 枚数が 10 枚でも、値段が高ければあふれる
        with self.assertRaises(OverflowError):
            M.total_points(500_000_000, 10)
        self.assertEqual(M.total_points(1000, 10), 10_000)

    def test_zero_and_minus_are_refused(self):
        for count in (0, -1):
            with self.subTest(count=count):
                self.assertEqual(M.exchange(self.shop, "taro", count)[0], 400)

    def test_not_enough_points(self):
        self.assertEqual(M.exchange(self.shop, "taro", 1)[0], 409)

    def test_enough_points(self):  # ポイントがあれば、ふつうに換えられる
        self.shop.points["taro"] = 3500
        self.assertEqual(M.exchange(self.shop, "taro", 3)[0], 200)
        self.assertEqual(self.shop.points["taro"], 500)
        self.assertEqual(self.shop.gifts["taro"], 3)


if __name__ == "__main__":
    unittest.main()
