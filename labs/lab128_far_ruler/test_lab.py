import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _clinic import COUNT, HANAKO, Site, slip  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestFarRuler(unittest.TestCase):
    def test_short_numbers(self):  # 短い番号は、全員、自分の結果が出る
        site = Site(M, short=True)
        for n in range(1, COUNT + 1):
            self.assertEqual(site.show(slip(n, short=True))["n"], n)

    def test_everyone_sees_own_result(self):  # 17 けたの番号でも、全員、自分の結果が出る
        site = Site(M)
        seen = {n: (site.show(slip(n)) or {}).get("n") for n in range(1, COUNT + 1)}
        self.assertEqual([n for n, m in seen.items() if m != n], [])

    def test_decimal_point_is_accepted(self):  # 「….0」と届いても読める
        self.assertEqual(Site(M).show(slip(HANAKO) + ".0")["n"], HANAKO)

    def test_strange_input_shows_nothing(self):  # V2.2.1 番号の形をしていない物は、断る
        for text in ("", "abc", "2.0270108001700124e16", slip(HANAKO) + "0", "-1"):
            self.assertIsNone(Site(M).show(text), text)


if __name__ == "__main__":
    unittest.main()
