import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _cloud import BASE, FILES, ORDERS, STAFF, Cloud, by_list, by_number, logo, order  # noqa: E402

M = load(__file__)


class TestPublicBucket(unittest.TestCase):
    def test_everyone_sees_the_logo(self):  # お店のサイトのロゴは、今までどおり見える
        self.assertEqual(logo(M.SETTINGS), 200)

    def test_staff_can_work(self):  # 印刷の係は、一覧も、宛名の表も、全部見られる
        r = by_list(M.SETTINGS, STAFF)
        self.assertEqual((r["status"], r["names"], r["files"]), (200, len(FILES), ORDERS))

    def test_guest_cannot_list(self):  # 知らない人には、一覧も見せない
        r = by_list(M.SETTINGS)
        self.assertEqual((r["status"], r["files"], r["people"]), (403, 0, 0))

    def test_guest_cannot_guess(self):  # 番号を順に当てはめても、1 つも読めない
        self.assertEqual(by_number(M.SETTINGS)["files"], 0)

    def test_other_names_are_refused(self):  # 印刷の係に似た名前や、空の名前も、断る
        for who in ("", "print-staff2", "staff", "PRINT-STAFF"):
            with self.subTest(who=who):
                self.assertEqual(Cloud(M.SETTINGS).open(who, BASE + order(17))[0], 403)


if __name__ == "__main__":
    unittest.main()
