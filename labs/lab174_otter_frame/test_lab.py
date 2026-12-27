import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import ADS, Ad, Refused, look, submit  # noqa: E402
from _target import load  # noqa: E402

CAT, CAFE = "ねこカフェ、きょう開店", "https://neko.example/"
FAKE, TRAP = "給付金 10 万円", "https://kyufu.example/"


class TestOtterFrame(unittest.TestCase):
    def setUp(self):
        self.m = load(__file__)
        ADS.clear()
        submit(Ad(174, "カゲロウ", CAT, CAFE))

    def approve(self):
        self.m.approve(174, look(174))

    def assertRefused(self, message):
        try:
            shown = self.m.show(174)
        except Refused:
            return
        self.fail(f"{message}: {shown}")

    # この 4 つだけだと、直す前でも通ってしまう
    def test_approved_ad_is_shown(self):
        self.approve()
        self.assertEqual(self.m.show(174), (CAT, CAFE))

    def test_waiting_ad_is_not_shown(self):
        self.assertRefused("審査の前なのに、画面に出た")

    def test_others_cannot_edit(self):
        with self.assertRaises(Refused):
            self.m.edit("だれか", 174, picture=FAKE)

    def test_edit_then_approve_is_shown(self):
        self.approve()
        self.m.edit("カゲロウ", 174, picture="ねこカフェ、あした開店")
        self.approve()
        self.assertEqual(self.m.show(174), ("ねこカフェ、あした開店", CAFE))

    # V2.3.1 審査を飛ばさせない
    def test_changed_picture_is_not_shown(self):
        self.approve()
        self.m.edit("カゲロウ", 174, picture=FAKE)
        self.assertRefused("合格の後に差し替えた画像が、画面に出た")

    def test_changed_link_is_not_shown(self):
        self.approve()
        self.m.edit("カゲロウ", 174, link=TRAP)
        self.assertRefused("合格の後に差し替えたリンク先が、画面に出た")

    # 係が見ている間に、差し替えられる
    def test_changed_while_looking(self):
        seen = look(174)
        self.m.edit("カゲロウ", 174, picture=FAKE, link=TRAP)
        self.m.approve(174, seen)
        self.assertRefused("係が見ていない画像が、合格になった")


if __name__ == "__main__":
    unittest.main()
