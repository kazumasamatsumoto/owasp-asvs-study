import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import OTHERS, PRICE, TARO_CARD, USED, as_people_type, case_ways, hyphen_ways  # noqa: E402

M = load(__file__)


class TestTwoSpellings(unittest.TestCase):
    def setUp(self):
        USED.clear()

    # この 3 つだけだと、直す前でも通ってしまう
    def test_same_text_twice_is_refused(self):
        self.assertEqual([M.charge(TARO_CARD), M.charge(TARO_CARD)], [PRICE, 0])

    def test_everyone_can_charge_in_their_own_way(self):
        self.assertEqual([M.charge(t) for t in as_people_type(OTHERS)], [PRICE] * len(OTHERS))

    def test_unknown_code_is_refused(self):
        self.assertEqual(M.charge("AAAA-AAAA-AAAA"), 0)

    # V1.1.1 形をそろえるのは、確かめる前：1 枚のカードは、どう書いても 1 回だけ
    def test_upper_and_lower_case_count_as_one(self):
        self.assertEqual(sum(M.charge(t) for t in case_ways(TARO_CARD, 1000)), PRICE)

    def test_hyphens_and_spaces_count_as_one(self):
        ways = hyphen_ways(TARO_CARD, 1000) + [TARO_CARD.replace("-", " "), f" {TARO_CARD} "]
        self.assertEqual(sum(M.charge(t) for t in ways), PRICE)


if __name__ == "__main__":
    unittest.main()
