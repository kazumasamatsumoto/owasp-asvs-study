import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import FISHING, HANAKO, KAGEROU, NEW, OLD, SHELTER, TARO, new_site  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


class TestOccupiedSign(unittest.TestCase):
    # この 3 つだけだと、直す前でも通ってしまう
    def test_editors_can_save_their_own_pages(self):
        site = new_site()
        for name, number in ((HANAKO, SHELTER), (KAGEROU, FISHING)):
            m.open_page(site, name, number)
            m.save_page(site, name, number, NEW)
            self.assertEqual(site.pages[number]["text"], NEW)
            self.assertIsNone(site.pages[number]["editing"])

    def test_two_editors_do_not_overwrite_each_other(self):
        site = new_site()
        m.open_page(site, TARO, SHELTER)
        with self.assertRaises(ValueError):
            m.open_page(site, HANAKO, SHELTER)

    def test_other_pages_cannot_be_saved(self):
        site = new_site()
        site.pages[SHELTER]["editing"] = KAGEROU
        with self.assertRaises(PermissionError):
            m.save_page(site, KAGEROU, SHELTER, "うその案内")
        self.assertEqual(site.pages[SHELTER]["text"], OLD)

    # V15.4.3 直せない人は、「編集中」にできない
    def test_only_editors_can_take_the_lock(self):
        site = new_site()
        for number in site.pages:
            if number != FISHING:
                with self.assertRaises(PermissionError):
                    m.open_page(site, KAGEROU, number)
        m.open_page(site, HANAKO, SHELTER)
        m.save_page(site, HANAKO, SHELTER, NEW)
        self.assertEqual(site.pages[SHELTER]["text"], NEW)


if __name__ == "__main__":
    unittest.main()
