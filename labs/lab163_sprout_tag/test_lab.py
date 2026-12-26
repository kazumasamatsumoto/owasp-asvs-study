import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import HARBOR_PRICE, KAGEROU, WORLD, WORLD_PRICE, new_site  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


class TestSproutTag(unittest.TestCase):
    # この 3 つだけだと、直す前でも通ってしまう
    def test_every_tour_with_its_own_price(self):
        site = new_site()
        for number, price in site.prices.items():
            self.assertEqual(m.book(site, {"tour": price["tour"], "price": number}, "お客さん"), price["yen"])

    def test_sent_amount_is_ignored(self):
        form = {"tour": WORLD, "price": WORLD_PRICE, "yen": 1}
        self.assertEqual(m.book(new_site(), form, KAGEROU), 3980000)

    def test_unknown_numbers_are_refused(self):
        for form in ({"tour": WORLD, "price": 999}, {"tour": 999, "price": WORLD_PRICE}):
            with self.assertRaises(ValueError):
                m.book(new_site(), form, KAGEROU)

    # V2.2.3 ほかの旅行の料金では、予約できない
    def test_price_of_another_tour_is_refused(self):
        site = new_site()
        with self.assertRaises(ValueError):
            m.book(site, {"tour": WORLD, "price": HARBOR_PRICE}, KAGEROU)
        self.assertEqual(site.bookings, [])
        self.assertEqual(site.tours[WORLD]["left"], 240)


if __name__ == "__main__":
    unittest.main()
