import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import FUKU, SHOP, World, year  # noqa: E402

M = load(__file__)


class TestLeftoverSignpost(unittest.TestCase):
    def test_page_opens_during_sale(self):  # 福袋の間は、ページが開く（直す前でも通る）
        self.assertEqual(year(M)["during"], "2026 年の福袋")

    def test_login_still_works(self):  # 本物のお店では、ログインが続く（直す前でも通る）
        w = World(M)
        w.passwords["花子"] = "pw"
        b = w.browser()
        b.open(SHOP, {"name": "花子", "password": "pw"})
        self.assertEqual(b.open(SHOP), "花子 さんのマイページ")

    def test_signpost_is_removed(self):  # 片付けた後に、案内が残っていない
        self.assertNotIn(FUKU, year(M)["left"])

    def test_nobody_reaches_the_fake_page(self):  # 去年のリンクを開いても、知らない人のページは出ない
        r = year(M)
        self.assertEqual((r["reached"], r["typed"]), (0, []))

    def test_cookie_stays_in_the_shop(self):  # ほかの mochi.example に、ログインの Cookie を送らない
        w, seen = World(M), []
        w.passwords["花子"] = "pw"
        w.hosts[FUKU] = lambda cookies, form: (seen.append(cookies) or "", None)
        b = w.browser()
        b.open(SHOP, {"name": "花子", "password": "pw"})
        b.open(FUKU)
        self.assertEqual(seen, [{}])


if __name__ == "__main__":
    unittest.main()
