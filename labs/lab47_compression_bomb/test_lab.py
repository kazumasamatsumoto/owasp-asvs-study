import gzip
import struct
import sys
import tracemalloc
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)

LINE = b"2026-12-19 19:00:00 GET /items/42 200\n"
MEMORY_LIMIT = 20_000_000  # 1 回の受け取りで使ってよいメモリ（20 MB）


def peak_memory(body: bytes):
    """receive_log を 1 回呼び、返事と、その間に使ったメモリの最大を返す。"""
    tracemalloc.start()
    try:
        reply = M.receive_log(body)
        return reply, tracemalloc.get_traced_memory()[1]
    finally:
        tracemalloc.stop()


class TestCompressionBomb(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # 手元のメモリの中だけで使う。同じ文字 5,000 万個は、gzip だと 5 万バイトほどになる
        cls.bomb = gzip.compress(b"a" * 50_000_000)

    def test_normal_log_is_accepted(self):
        reply = M.receive_log(gzip.compress(LINE * 3000))
        self.assertEqual((reply["status"], reply["bytes"], reply["lines"]), (200, len(LINE) * 3000, 3000))

    def test_big_body_is_refused(self):
        self.assertEqual(M.receive_log(b"x" * 1_000_001)["status"], 413)

    def test_broken_gzip_is_refused(self):
        good = gzip.compress(LINE * 100)
        for body in [b"not gzip", good[:-10]]:
            with self.subTest(body=body[:10]):
                self.assertEqual(M.receive_log(body)["status"], 400)

    def test_bomb_is_refused(self):  # V5.2.3 広げた後の大きさにも上限を付ける
        self.assertLess(len(self.bomb), 1_000_000)
        self.assertEqual(M.receive_log(self.bomb)["status"], 413)

    def test_bomb_does_not_use_memory(self):  # 全部広げてから測るのでは遅い
        _, peak = peak_memory(self.bomb)
        self.assertLess(peak, MEMORY_LIMIT)

    def test_declared_size_is_not_trusted(self):  # gzip の末尾の「元の大きさ」は、送る側が書き換えられる
        liar = self.bomb[:-4] + struct.pack("<I", 500)
        reply, peak = peak_memory(liar)
        self.assertNotEqual(reply["status"], 200)
        self.assertLess(peak, MEMORY_LIMIT)


if __name__ == "__main__":
    unittest.main()
