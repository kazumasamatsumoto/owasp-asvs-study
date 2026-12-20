import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _clock import Clock  # noqa: E402
from _guess import guess_mac  # noqa: E402

M = load(__file__)
MSG = "order=1042&amount=5000&status=paid"


def ticks(mac):
    c = Clock()
    M.accept_payment(MSG, mac, c)
    return c.ticks


class TestTimingCompare(unittest.TestCase):
    def test_right_mac_accepted(self):  # 正しい署名は、今までどおり受け付ける
        self.assertTrue(M.accept_payment(MSG, M.sign(MSG), Clock()))

    def test_wrong_mac_rejected(self):  # 違う署名・長さの違う署名・空は受け付けない
        good = M.sign(MSG)
        for bad in [good[:-1] + ("0" if good[-1] != "0" else "1"), good[:-1], good + "0", "", "0" * 64]:
            with self.subTest(bad=bad):
                self.assertFalse(M.accept_payment(MSG, bad, Clock()))

    def test_same_time_whatever_matches(self):  # V11.2.4 合っている文字の数で、比べる回数が変わらない
        good = M.sign(MSG)
        flip = lambda c: "0" if c != "0" else "1"  # noqa: E731
        all_wrong = "".join(flip(c) for c in good)
        last_wrong = good[:-1] + flip(good[-1])
        self.assertEqual(ticks(all_wrong), ticks(last_wrong))

    def test_same_time_whatever_length(self):  # V11.2.4 長さが違っても、すぐには返さない
        good = M.sign(MSG)
        self.assertEqual(ticks(""), ticks("0" * 64))
        self.assertEqual(ticks(good[:10]), ticks("0" * 64))

    def test_guessing_fails(self):  # V11.2.4 返事の遅さから、署名を 1 文字ずつ当てられない
        result = guess_mac(M.accept_payment, MSG)
        self.assertFalse(result["accepted"])
        self.assertNotEqual(result["mac"], M.sign(MSG))


if __name__ == "__main__":
    unittest.main()
