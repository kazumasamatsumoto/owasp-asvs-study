import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import BOXES, PRINTER, Box, Member, Refused  # noqa: E402
from _target import load  # noqa: E402

HANAKO = Member("花子", 417, "みなと町 1-1")
KAGEROU = Member("カゲロウ", 902, "かげ町 9-9")


class TestElephantErrand(unittest.TestCase):
    def setUp(self):
        self.m = load(__file__)
        BOXES.clear()
        self.box = BOXES.add(Box("neko-rusuban", "花子", ["留守の家 1", "留守の家 2"]))

    # この 4 つだけだと、直す前でも通ってしまう
    def test_own_order_arrives(self):
        self.m.permit(self.box, HANAKO)
        got = self.m.order(HANAKO, {"box": "neko-rusuban"})
        self.assertEqual(got, {"to": HANAKO.address, "pages": self.box.pages})

    def test_owner_can_open(self):
        self.assertEqual(self.m.open_box("neko-rusuban", "花子"), self.box.pages)

    def test_stranger_cannot_open(self):
        self.m.permit(self.box, HANAKO)
        with self.assertRaises(Refused):
            self.m.open_box("neko-rusuban", "カゲロウ")

    def test_printer_without_permit(self):
        with self.assertRaises(Refused):
            self.m.order(HANAKO, {"box": "neko-rusuban"})

    # V8.3.3 印刷屋さんの許可ではなく、頼んだ人の許可で決める
    def test_other_member_cannot_order_my_box(self):
        self.m.permit(self.box, HANAKO)
        with self.assertRaises(Refused, msg="他人の箱の中身を刷って、送ってしまった"):
            self.m.order(KAGEROU, {"box": "neko-rusuban"})

    def test_box_owner_of_another_box(self):
        mine = BOXES.add(Box("kage-box", "カゲロウ", ["ちらし"]))
        self.m.permit(self.box, HANAKO)
        self.m.permit(mine, KAGEROU)
        self.assertEqual(self.m.order(KAGEROU, {"box": "kage-box"})["pages"], ["ちらし"])
        with self.assertRaises(Refused, msg="自分の箱の許可で、他人の箱が開いた"):
            self.m.order(KAGEROU, {"box": "neko-rusuban"})

    # 番号は、注文の紙からではなく、ログインから取る
    def test_number_on_the_form_is_not_trusted(self):
        self.m.permit(self.box, HANAKO)
        with self.assertRaises(Refused, msg="注文の紙に書いた番号を、信じてしまった"):
            self.m.order(KAGEROU, {"box": "neko-rusuban", "number": HANAKO.number})

    def test_log_tells_who_asked(self):
        self.m.permit(self.box, HANAKO)
        self.m.order(HANAKO, {"box": "neko-rusuban"})
        self.assertIn(str(HANAKO.number), self.box.log[-1], "だれのお使いか、記録に残っていない")


if __name__ == "__main__":
    unittest.main()
