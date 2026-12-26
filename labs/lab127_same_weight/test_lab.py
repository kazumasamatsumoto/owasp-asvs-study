import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _contract import CHEAP, HIGH, PEOPLE, Site, make_pair, price  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestSameWeight(unittest.TestCase):
    def setUp(self):
        self.site = Site(M)
        self.pairs = {name: make_pair(name) for name in PEOPLE}
        for name, (agreed, _) in self.pairs.items():
            self.site.agree(name, agreed)

    def test_agreed_paper_is_accepted(self):  # 本人が認めた申込書は、そのまま通る
        for name, (agreed, _) in self.pairs.items():
            self.assertEqual(price(agreed), CHEAP)
            self.assertTrue(self.site.check(name, agreed), name)

    def test_edited_paper_is_refused(self):  # あとから書きかえた申込書は、断る
        for name, (agreed, _) in self.pairs.items():
            self.assertFalse(self.site.check(name, agreed.replace(b'"3,000"', b'"300,000"')), name)

    def test_swapped_paper_is_refused(self):  # V11.4.1 初めから 2 つ作ってあった、金額の違う申込書も断る
        self.assertEqual({price(other) for _, other in self.pairs.values()}, {HIGH})
        passed = [name for name, (_, other) in self.pairs.items() if self.site.check(name, other)]
        self.assertEqual(passed, [])

    def test_other_persons_paper_is_refused(self):  # ほかの人の申込書は、通らない
        self.assertFalse(self.site.check(PEOPLE[0], self.pairs[PEOPLE[1]][0]))


if __name__ == "__main__":
    unittest.main()
