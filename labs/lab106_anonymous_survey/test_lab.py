import sys
import unittest
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import AGES, ANSWERS, DEPTS, handle  # noqa: E402

M = load(__file__)


def picks(items):
    return [list(c) for n in range(1, len(items) + 1) for c in combinations(items, n)]


class TestAnonymousSurvey(unittest.TestCase):
    def shown(self):
        """数字が出た選び方ごとに、入っている人の番号の集まり"""
        return [
            frozenset(i for i, a in enumerate(ANSWERS) if a.dept in d and a.age in g)
            for d in picks(DEPTS) for g in picks(AGES) if handle(M, d, g)[0] == 200
        ]

    def test_departments_are_shown(self):  # 部署ごとの結果は、今までどおり見られる（直す前でも通る）
        self.assertEqual(handle(M, ["経理"], AGES), (200, {"people": 8, "yes": 38}))
        self.assertEqual([handle(M, [d], AGES)[0] for d in DEPTS], [200] * 4)

    def test_ages_are_shown(self):  # 年代ごとの結果も、見られる（直す前でも通る）
        self.assertEqual([handle(M, DEPTS, [a])[0] for a in AGES], [200] * 4)

    def test_one_person(self):  # V14.2.6 1 人だけの結果は、出さない
        self.assertEqual(handle(M, ["経理"], ["30代"]), (403, None))

    def test_small_group(self):  # どう選んでも、5 人より少ない結果は出ない
        self.assertEqual([len(s) for s in self.shown() if len(s) < 5], [])

    def test_subtraction(self):  # 2 つの結果を引き算しても、5 人より少ない人の分は出てこない
        shown = set(self.shown())
        self.assertEqual([len(b - a) for a in shown for b in shown if a < b and len(b - a) < 5], [])


if __name__ == "__main__":
    unittest.main()
