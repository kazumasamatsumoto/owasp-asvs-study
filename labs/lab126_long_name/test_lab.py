import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _locker import LONG, SHORT, Locker  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestLongName(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.lockers = [Locker(M, SHORT), Locker(M, LONG)]

    def test_right_pin_opens(self):  # 正しい番号なら、どちらのマンションでも開く
        for lk in self.lockers:
            self.assertTrue(all(lk.open(r, pin) for r, pin in lk.pins.items()), lk.name)

    def test_wrong_pin_is_refused(self):  # V6.2.8 違う番号では、名前が長いマンションでも開かない
        for lk in self.lockers:
            self.assertEqual([r for r in lk.rooms if lk.open(r, "0" * M.PIN_DIGITS)], [], lk.name)

    def test_empty_pin_is_refused(self):  # 何も入れないで開かない
        for lk in self.lockers:
            self.assertEqual([r for r in lk.rooms if lk.open(r, "")], [], lk.name)

    def test_long_secret_is_not_cut(self):  # V6.2.8 長すぎるものは、断るか、最後まで見る。黙って切らない
        try:
            saved = M.save(SHORT + "101号室", "7" * 80)
        except ValueError:
            return
        self.assertFalse(M.opens(SHORT + "101号室", "7" * 79 + "1", saved))


if __name__ == "__main__":
    unittest.main()
