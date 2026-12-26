import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _capsule import NONCE_LEN, TARO, deliver, letters, open_in_2032, peek  # noqa: E402
from _target import load  # noqa: E402
from mini_aes import gcm_encrypt  # noqa: E402

M = load(__file__)


class TestOpenedEarly(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.key, cls.box = deliver(M)
        cls.letters = {n: text for n, _, _, text in letters()}

    def test_mini_aes_is_real_aes_gcm(self):  # GCM の仕様書のテストケース 14（256 ビットの鍵、全部 0）
        self.assertEqual(gcm_encrypt(bytes(32), bytes(12), bytes(16)).hex(), "cea7403d4d606b6e074ec5d3baf39d18d0d1c8a799996bf0265b98b5d48ab919")

    def test_everyone_can_open_in_2032(self):  # 5 年後、鍵が届いたら、全員の手紙が読める
        for n, text in self.letters.items():
            self.assertEqual(open_in_2032(self.key, self.box[n]), text)

    def test_nobody_can_read_today(self):  # 鍵が無ければ、自分の手紙を知っていても、ほかの人の手紙は読めない
        read = [n for n in self.letters if n != 7 and peek(TARO, self.box[7], self.box[n]) == self.letters[n]]
        self.assertEqual(read, [])

    def test_nonce_is_used_once(self):  # V11.3.4 同じ鍵で、同じ nonce を 2 回使わない
        self.assertEqual(len({e[:NONCE_LEN] for e in self.box.values()}), 36)

    def test_same_letter_twice(self):  # 同じ日に、同じ文を 2 回暗号にしても、違う封筒になる
        self.assertNotEqual(M.seal(self.key, "2027-01-11", "おなじ文"), M.seal(self.key, "2027-01-11", "おなじ文"))

    def test_change_is_found(self):  # 封筒を 1 文字でも書き換えたら、開くときに分かる
        e = bytearray(self.box[12])
        e[NONCE_LEN] ^= 1
        with self.assertRaises(ValueError):
            open_in_2032(self.key, bytes(e))


if __name__ == "__main__":
    unittest.main()
