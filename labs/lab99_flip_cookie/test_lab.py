import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import mini_aes  # noqa: E402
from _shop import TEXT, attack, flip, honest, page  # noqa: E402

M = load(__file__)


class TestFlipCookie(unittest.TestCase):
    def test_honest(self):  # もらったままの Cookie なら、今までどおり 5% 引き
        r = honest(M)
        self.assertEqual((r["status"], r["off"], r["price"]), (200, 5, 93100))

    def test_cookie_is_encrypted(self):  # Cookie から中身は読めず、同じ中身でも毎回違う
        a, b = M.make_cookie(TEXT), M.make_cookie(TEXT)
        self.assertNotIn(b"0412", bytes.fromhex(a))
        self.assertNotEqual(a, b)

    def test_price_does_not_drop(self):  # どこを書き換えても、安くならない
        self.assertEqual(attack(M)["best"], 93100)

    def test_every_change_is_rejected(self):  # どの 1 か所を書き換えても、受け付けない
        cookie = M.make_cookie(TEXT)
        self.assertEqual({page(M, flip(cookie, i))["status"] for i in range(len(cookie) // 2)}, {400})


class TestMiniAes(unittest.TestCase):
    def test_gcm_spec(self):  # GCM の仕様書の Test Case 2
        out = mini_aes.gcm_encrypt(bytes(16), bytes(12), bytes(16))
        self.assertEqual(out.hex(), "0388dace60b6a392f328c2b971b2fe78" "ab6e47d42cec13bdf53a67b21257bddf")
        self.assertEqual(mini_aes.ctr(bytes(16), bytes(12), bytes(16)), out[:16])


if __name__ == "__main__":
    unittest.main()
