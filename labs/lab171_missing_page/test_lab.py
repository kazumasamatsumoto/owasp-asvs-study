import sys
import unittest
from dataclasses import replace
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import Aquarium, Bank  # noqa: E402
from _target import load  # noqa: E402

POOL = ("振り込み", "ペンギンのプール", "にせの工務店", 48_000_000)
STOP = ("取り消し", "ペンギンのプール", "", 0)
FISH = ("振り込み", "アジ", "魚屋さん", 30_000)
ICE = ("振り込み", "氷", "氷屋さん", 8_000)


class TestMissingPage(unittest.TestCase):
    def setUp(self):
        self.m = load(__file__)  # 受け取った番号を、テストごとに最初に戻す
        self.aq, self.bank = Aquarium(), Bank(self.m.accept)
        self.bank.receive(self.aq.send([POOL]))

    def morning(self):
        return [slip for slip, _ in self.bank.nine_oclock()]

    # この 4 つだけだと、直す前でも通ってしまう
    def test_cancel_works(self):
        self.bank.receive(self.aq.send([FISH, STOP, ICE]))
        self.assertEqual(self.morning(), ["アジ", "氷"])

    def test_days_continue(self):
        self.assertEqual(self.morning(), ["ペンギンのプール"])
        self.bank.receive(self.aq.send([FISH]))
        self.assertEqual(self.morning(), ["アジ"])

    def test_rewritten_line_is_refused(self):
        lines = self.aq.send([FISH, STOP])
        lines[0] = replace(lines[0], to="カゲロウさん", yen=9_000_000)
        self.bank.receive(lines)
        self.assertEqual(self.morning(), [])

    def test_same_line_twice_is_refused(self):
        lines = self.aq.send([FISH, ICE])
        self.bank.receive([lines[0], *lines])
        self.assertEqual(self.morning(), [])

    # V4.1.5 途中の 1 行が抜けていたら、受け付けない
    def test_missing_line(self):
        lines = self.aq.send([FISH, STOP, ICE])
        self.bank.receive([x for x in lines if x.kind != "取り消し"])
        self.assertEqual(self.morning(), [], "取り消しの行が抜けたのに、振り込んだ")

    def test_missing_first_line(self):
        self.bank.receive(self.aq.send([STOP, FISH])[1:])
        self.assertEqual(self.morning(), [], "最初の行が抜けたのに、振り込んだ")

    # 後ろを切り取られると、番号は続いて見える
    def test_missing_tail(self):
        self.bank.receive(self.aq.send([FISH, ICE, STOP])[:-2])
        self.assertEqual(self.morning(), [], "後ろの行が抜けたのに、振り込んだ")

    def test_nothing_arrived(self):
        self.aq.send([STOP])
        self.bank.receive([])
        self.assertEqual(self.morning(), [], "1 行も届かないのに、振り込んだ")

    def test_send_again(self):
        lines = self.aq.send([FISH, STOP, ICE])
        self.bank.receive(lines[:1] + lines[2:])
        self.bank.receive(lines)  # 電話で確かめて、同じ行を送り直す
        self.assertEqual(self.morning(), ["アジ", "氷"])


if __name__ == "__main__":
    unittest.main()
