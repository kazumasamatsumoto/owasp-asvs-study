import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import saturday_night  # noqa: E402

M = load(__file__)


class TestObedientWaiter(unittest.TestCase):
    def setUp(self):
        self.shop = saturday_night()
        self.before = {t: list(o) for t, o in self.shop.orders.items()}

    def refused(self, do):
        status, _ = M.tap(self.shop, do, 12)
        self.assertEqual(status, 404, do)
        self.assertEqual(self.shop.orders, self.before, do)

    def test_staff_jobs_are_refused(self):  # V8.2.1 店員の仕事は、席のタブレットから動かない
        self.refused("free_bill")
        self.refused("finish_day")

    def test_names_nobody_wrote_on_a_button_are_refused(self):  # V2.2.1 言語がはじめから持っている名前も、動かない
        for do in ("__init__", "__class__", "__setattr__", "yen", "sales", "orders", "", "WATER"):
            self.refused(do)

    def test_guest_buttons_still_work(self):
        self.assertEqual(M.tap(self.shop, "water", 12), (200, "12 番の席に、お水を持っていきます"))
        self.assertEqual(M.tap(self.shop, "call", 5)[0], 200)
        self.assertIn(f"{self.shop.yen(12):,} 円", M.tap(self.shop, "total", 12)[1])

    def test_staff_can_still_finish_the_day(self):  # 店員の仕事そのものは、消さない
        self.shop.finish_day()
        self.assertEqual(self.shop.dishes(), 0)


if __name__ == "__main__":
    unittest.main()
