import random
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
T = 1_796_432_400  # 作り物の受付時刻


def guess_from_time(seed: int) -> str:
    """攻撃者の手元で、時刻を種にして同じ作り方をまねる。"""
    rng = random.Random(seed)
    return "".join(rng.choice("0123456789abcdef") for _ in range(16))


class TestPredictableRandom(unittest.TestCase):
    def test_normal_reset(self):
        store = {}
        token = M.issue_reset_token(store, "hanako@example.com", T)
        self.assertEqual(M.use_reset_token(store, token, T + 60), "hanako@example.com")
        self.assertIsNone(M.use_reset_token(store, token, T + 120))  # 2 回目は使えない

    def test_expired(self):
        store = {}
        token = M.issue_reset_token(store, "hanako@example.com", T)
        self.assertIsNone(M.use_reset_token(store, token, T + M.VALID_SECONDS + 1))

    def test_cannot_guess_from_time(self):  # V11.5.1
        store = {}
        M.issue_reset_token(store, "hanako@example.com", T)
        for seed in range(T - 60, T + 61):
            self.assertIsNone(M.use_reset_token(store, guess_from_time(seed), T + 30))

    def test_same_second_differs(self):  # V11.5.1
        store = {}
        a = M.issue_reset_token(store, "hanako@example.com", T)
        b = M.issue_reset_token(store, "jiro@example.com", T)
        self.assertNotEqual(a, b)

    def test_long_enough(self):  # V11.5.1（128 ビット以上）
        tokens = {M.issue_reset_token({}, "hanako@example.com", T + i) for i in range(200)}
        self.assertEqual(len(tokens), 200)
        self.assertTrue(all(len(t) >= 32 for t in tokens))


if __name__ == "__main__":
    unittest.main()
