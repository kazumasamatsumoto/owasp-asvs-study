import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _inn import GUESTS, Inn, Request  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
STAFF = {"sid": "s-okami"}


class TestInternalHeader(unittest.TestCase):
    def setUp(self):
        self.inn = Inn(M)

    def test_public_page(self):
        self.assertEqual(self.inn.open("/")[0], 200)

    def test_staff_can_open(self):
        self.assertEqual(self.inn.open("/staff/guests", cookies=STAFF), (200, GUESTS))

    def test_without_login(self):
        self.assertEqual(self.inn.open("/staff/guests"), (302, "/login"))

    def test_gate_does_not_loop(self):  # 係が自分で出す通信には、係は立たない
        self.inn.open("/")
        self.assertEqual(self.inn.gate_calls, 1)

    def test_mark_from_outside(self):  # 外から印を付けて来ても、係が立つ
        for mark in ("yes", "YES", "true", "1", "", "確認済み"):
            with self.subTest(mark=mark):
                inn = Inn(M)
                self.assertEqual(inn.open("/staff/guests", {"x-gate-passed": mark}), (302, "/login"))
                self.assertEqual(inn.gate_calls, 1)

    def test_mark_changes_every_start(self):  # 印は、起動するたびに変わる
        self.assertNotEqual(load(__file__).MARK, load(__file__).MARK)

    def test_page_checks_too(self):  # 係を通らずにページへ届いても、ページが止める
        self.assertEqual(M.guests(Request("/staff/guests"), self.inn), (302, "/login"))


if __name__ == "__main__":
    unittest.main()
