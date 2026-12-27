import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import FakeAnswerWifi, FoxWifi, Refused, Wifi, peek, send  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)
TEXT = "夜になると、胸が苦しくなります"


class TestFoxCourier(unittest.TestCase):
    # この 3 つだけだと、直す前でも通ってしまう
    def test_message_arrives_with_the_strong_cipher(self):
        wifi = Wifi()
        self.assertEqual(send(m, m, wifi, TEXT), TEXT)
        self.assertEqual(wifi.seen[0][0], "new")
        self.assertIsNone(peek(wifi.seen[0][1])[0])

    def test_no_encryption_is_refused(self):
        for offer in ([], ["none"]):
            with self.assertRaises(Refused):
                m.choose(offer)

    def test_unknown_answer_is_refused(self):
        with self.assertRaises(Refused):
            m.accept("none")

    # V12.1.1 / V12.1.2 一覧や返事を書きかえられても、弱い暗号では送らない
    def nobody_can_peek(self, wifi):
        try:
            send(m, m, wifi, TEXT)
        except Refused:
            pass
        for _, box in wifi.seen:
            self.assertIsNone(peek(box)[0], "Wi-Fi の持ち主に、中身を読まれた")

    def test_removed_strong_cipher(self):
        self.nobody_can_peek(FoxWifi())

    def test_rewritten_answer(self):
        self.nobody_can_peek(FakeAnswerWifi())


if __name__ == "__main__":
    unittest.main()
