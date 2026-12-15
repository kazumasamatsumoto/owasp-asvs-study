import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import mini_aes  # noqa: E402
import picture  # noqa: E402

M = load(__file__)
KEY = bytes(range(16))  # テスト用の作り物の鍵
PIC = picture.draw("7294")


class TestWeakCrypto(unittest.TestCase):
    def test_picture_does_not_show_through(self):  # V11.3.1・V11.3.2（同じ暗号文のブロックが無い）
        for shift in range(16):  # nonce の長さにかかわらず、どこから区切っても重ならない
            got = [b for b in mini_aes.blocks(M.seal(KEY, PIC)[shift:]) if len(b) == 16]
            self.assertEqual(len(set(got)), len(got))

    def test_same_picture_twice(self):  # V11.3.4（毎回ちがう nonce を使う）
        self.assertFalse(M.seal(KEY, PIC) == M.seal(KEY, PIC), "2 回とも同じ暗号文になった")

    def test_tampering_is_rejected(self):  # V11.3.3（どこを書き換えても、元に戻さない）
        sealed = M.seal(KEY, PIC)
        for i in (0, len(sealed) // 2, len(sealed) - 1):
            bad = sealed[:i] + bytes([sealed[i] ^ 1]) + sealed[i + 1:]
            with self.subTest(i=i), self.assertRaises(ValueError):
                M.unseal(KEY, bad)

    def test_wrong_key(self):
        with self.assertRaises(ValueError):
            M.unseal(bytes(16), M.seal(KEY, PIC))

    def test_round_trip(self):
        self.assertEqual(M.unseal(KEY, M.seal(KEY, PIC)), PIC)


class TestMiniAes(unittest.TestCase):
    """部品の正しさを、公式の例と照らし合わせる。"""

    def test_fips197(self):  # FIPS 197 Appendix C
        pt = bytes.fromhex("00112233445566778899aabbccddeeff")
        for size, want in [
            (16, "69c4e0d86a7b0430d8cdb78070b4c55a"),
            (24, "dda97ca4864cdfe06eaf70a0ec0d7191"),
            (32, "8ea2b7ca516745bfeafc49904b496089"),
        ]:
            ct = mini_aes.ecb_encrypt(bytes(range(size)), pt)
            self.assertEqual(ct.hex(), want)
            self.assertEqual(mini_aes.ecb_decrypt(bytes(range(size)), ct), pt)

    def test_gcm_spec(self):  # GCM の仕様書の Test Case 2・3
        self.assertEqual(
            mini_aes.gcm_encrypt(bytes(16), bytes(12), bytes(16)).hex(),
            "0388dace60b6a392f328c2b971b2fe78" "ab6e47d42cec13bdf53a67b21257bddf",
        )
        key, nonce = bytes.fromhex("feffe9928665731c6d6a8f9467308308"), bytes.fromhex("cafebabefacedbaddecaf888")
        pt = bytes.fromhex(
            "d9313225f88406e5a55909c5aff5269a86a7a9531534f7da2e4c303d8a318a72"
            "1c3c0c95956809532fcf0e2449a6b525b16aedf5aa0de657ba637b391aafd255"
        )
        out = mini_aes.gcm_encrypt(key, nonce, pt)
        self.assertEqual(out[-16:].hex(), "4d5c2af327cd64a62cf35abd2ba6fab4")
        self.assertEqual(mini_aes.gcm_decrypt(key, nonce, out), pt)


if __name__ == "__main__":
    unittest.main()
