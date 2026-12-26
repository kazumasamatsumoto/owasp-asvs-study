import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import HANAKO, HANAKO_DAY, KAGEROU, KAGEROU_DAY, days, shoot, weddings  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


class TestKimonoSign(unittest.TestCase):
    # この 2 つだけだと、直す前でも通ってしまう
    def test_one_wedding(self):
        albums = {}
        m.save(albums, *HANAKO_DAY, shoot(HANAKO))
        self.assertEqual(m.open_album(albums, *HANAKO_DAY), shoot(HANAKO))

    def test_january_to_october(self):
        albums = {}
        year = [(day, couple) for day, couple in weddings() if day[0] <= 10]
        for day, couple in year:
            m.save(albums, *day, shoot(couple, 3))
        for day, couple in year:
            self.assertEqual(m.open_album(albums, *day), shoot(couple, 3))

    # V8.2.2 11 月 1 日の式の後も、1 月 11 日のカードで開くのは、花子さんの写真
    def test_november_does_not_replace_january(self):
        albums = {}
        m.save(albums, *HANAKO_DAY, shoot(HANAKO))
        m.save(albums, *KAGEROU_DAY, shoot(KAGEROU))
        self.assertEqual(m.open_album(albums, *HANAKO_DAY), shoot(HANAKO))
        self.assertEqual(m.open_album(albums, *KAGEROU_DAY), shoot(KAGEROU))

    # V8.2.2 1 年の、どの 2 つの日も、同じ名前にならない
    def test_every_day_has_its_own_name(self):
        names = {m.album_name(*day) for day in days()}
        self.assertEqual(len(names), 365)


if __name__ == "__main__":
    unittest.main()
