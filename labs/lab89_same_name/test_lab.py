import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _shelf import ATTACKED, COMPANY, PUBLIC, build  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestSameName(unittest.TestCase):
    def versions(self, site):
        return {p["name"]: (p["version"], p["shelf"]) for p in site.parts}

    def test_normal_build(self):  # ふだんは、社内の部品も外の部品も、新しい版が入る
        result, site = build(M.choose, COMPANY, PUBLIC)
        self.assertEqual(result, "3 個の部品を入れました")
        self.assertEqual(self.versions(site), {"maruyama-price": ("1.4.0", "社内"), "calendar-parts": ("2.10.0", "外"), "photo-frame": ("5.0.2", "外")})

    def test_same_name_on_public_shelf(self):  # 外の棚に同じ名前の 99.0.0 があっても、社内のものを使う
        _, site = build(M.choose, COMPANY, ATTACKED)
        self.assertEqual(self.versions(site)["maruyama-price"], ("1.4.0", "社内"))
        self.assertEqual(site.leaked, [])

    def test_company_shelf_is_empty(self):  # 社内の棚が空の日も、外の棚の同じ名前で代えない
        result, site = build(M.choose, {}, ATTACKED)
        self.assertIn("止めました", result)
        self.assertEqual(site.leaked, [])


if __name__ == "__main__":
    unittest.main()
