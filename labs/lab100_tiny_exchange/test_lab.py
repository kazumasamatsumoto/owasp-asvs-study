import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _wallet import RATE, at_once, gains, one_yen, tiny  # noqa: E402

M = load(__file__)


class TestTinyExchange(unittest.TestCase):
    def test_at_once(self):  # ふつうの両替はできる。往復しても、減るのは 1 円まで（直す前でも通る）
        r = at_once(M)
        self.assertEqual(r["cents"], 6410)
        self.assertIn(r["end"], (9_999, 10_000))

    def test_one_yen(self):  # 1 円は、2 円にならない。断られたら、1 円のまま
        self.assertLessEqual(one_yen(M)["end"], 1)

    def test_tiny(self):  # 小分けにしても、増えない
        self.assertLessEqual(tiny(M)["history"][-1], 10_000)

    def test_no_amount_gains(self):  # 1 円から 10,000 円まで、往復して増える金額が無い
        self.assertEqual(gains(M)["gain"], 0)

    def test_never_gives_more_value(self):  # どちら向きでも、渡した分より値打ちのあるお金を返さない
        for n in range(2, 3000):
            self.assertLessEqual(M.to_cents(n) * RATE, n * 100)
            self.assertLessEqual(M.to_yen(n) * 100, n * RATE)

    def test_zero_is_refused(self):  # お金を受け取って、0 を返すこともしない
        self.assertEqual(one_yen(M), {"cents": 0, "end": 1, "refused": 1})


if __name__ == "__main__":
    unittest.main()
