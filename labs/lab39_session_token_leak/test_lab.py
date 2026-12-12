import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
TOKEN = "9c1e7a3f52d0b846"
OTHERS = f"token={TOKEN};user=sato;mfa=ok;".encode()


class TestResponseOverread(unittest.TestCase):
    def setUp(self):
        self.mem = M.make_memory(OTHERS)

    def test_normal(self):
        out = M.well_known(self.mem, "vpn.example.com")
        self.assertEqual(out, b'{"issuer":"https://vpn.example.com"}')

    def test_long_host_leaks_nothing(self):  # V1.4.1（組み立てる場所の外を送らない）
        out = M.well_known(self.mem, "A" * 70)
        self.assertNotIn(TOKEN.encode(), out)
        self.assertLessEqual(len(out), M.BUF)

    def test_one_byte_over(self):  # 1 バイトでもはみ出したら、途中で切れた返事も送らない
        host = "A" * (M.BUF - 20)  # JSON 全体で 49 バイト
        self.assertEqual(M.well_known(self.mem, host), b"")

    def test_exact_fit(self):  # ちょうど入るときは送る
        host = "A" * (M.BUF - 21)
        self.assertEqual(len(M.well_known(self.mem, host)), M.BUF)


class TestKillSessions(unittest.TestCase):
    def test_kill_all_sessions(self):  # 更新の後に、盗まれたトークンを使えなくする
        sessions = {TOKEN: "sato"}
        self.assertEqual(M.whoami(sessions, TOKEN), "sato")
        M.kill_all_sessions(sessions)
        self.assertIsNone(M.whoami(sessions, TOKEN))


if __name__ == "__main__":
    unittest.main()
