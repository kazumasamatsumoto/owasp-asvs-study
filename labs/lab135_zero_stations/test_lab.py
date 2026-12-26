import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _menu import DISHES, FOODS, table  # noqa: E402

M = load(__file__)


class TestZeroStations(unittest.TestCase):
    def test_in_the_middle(self):  # 途中に書いてあれば「あり」（直す前も、できている）
        self.assertEqual(M.mark("鶏肉、玉ねぎ、卵", "卵"), "あり")

    def test_not_there(self):  # 無ければ「なし」（惜しい直し方は、ここで落ちる）
        self.assertEqual(M.mark("米", "卵"), "なし")

    def test_at_the_very_front(self):  # V16.5.3 いちばん前でも、見落とさない
        self.assertEqual(M.mark("卵、だし、砂糖、しょうゆ", "卵"), "あり")

    def test_whole_month(self):  # V16.5.3 1 か月の献立の、4 つの食べ物の印が、全部合っている
        for food in FOODS:
            wrong = [name for name, made_of, m in table(M, food) if (m == "あり") != (food in made_of)]
            self.assertEqual(wrong, [], food)
        self.assertEqual(len(DISHES), 60)


if __name__ == "__main__":
    unittest.main()
