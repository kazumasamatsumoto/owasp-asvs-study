import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
SECRETS = b"session=7f3a9c21;user=sato;pw=fake-pass-42;"


class TestHeartbeatOverread(unittest.TestCase):
    def setUp(self):
        self.mem = M.make_memory(SECRETS)

    def test_normal(self):
        self.assertEqual(M.heartbeat(self.mem, b"BIRD", 4), b"BIRD")

    def test_normal_twice(self):
        M.heartbeat(self.mem, b"BIRD", 4)
        self.assertEqual(M.heartbeat(self.mem, b"HELLO", 5), b"HELLO")

    def test_longer_than_sent(self):  # V1.4.1（届いた長さより先を読ませない）
        out = M.heartbeat(self.mem, b"BIRD", 60)
        self.assertEqual(out, b"")
        self.assertNotIn(b"session", out)

    def test_huge_length(self):  # 長さの欄は最大 65535
        out = M.heartbeat(self.mem, b"A", 65535)
        self.assertNotIn(b"fake-pass", out)

    def test_one_byte_over(self):  # 1 バイトでも長ければ返さない
        self.assertEqual(M.heartbeat(self.mem, b"BIRD", 5), b"")

    def test_too_long_payload(self):  # 受け取り用の場所より長い文字で、ほかの人のデータを上書きさせない
        M.heartbeat(self.mem, b"X" * 40, 40)
        self.assertIn(SECRETS, bytes(self.mem))


if __name__ == "__main__":
    unittest.main()
