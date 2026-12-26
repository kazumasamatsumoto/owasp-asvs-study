import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _parcel import HANAKO, PARCELS, measure, ordinary, same_shelf  # noqa: E402

M = load(__file__)
COUNT = 6_000


class TestSameShelf(unittest.TestCase):
    def test_finds_parcel(self):  # 花子さんの荷物が、今までどおり見える
        self.assertEqual(M.track(HANAKO, PARCELS), [PARCELS[HANAKO[0]]])

    def test_same_number_once(self):  # 同じ番号は、1 回にまとめる。無い番号は「見つかりません」
        self.assertEqual(M.track(HANAKO * 3 + ["000000000000"], PARCELS), [PARCELS[HANAKO[0]], "見つかりません"])

    def test_chosen_numbers_are_not_slow(self):  # V15.2.2 ねらって並べた番号でも、ふつうの番号と同じくらいで終わる
        normal = measure(M, ordinary(COUNT), 3)
        chosen = measure(M, same_shelf(COUNT), 2)
        self.assertLess(chosen, normal * 20 + 0.02)


if __name__ == "__main__":
    unittest.main()
