import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _clinic import CONNECTIONS, Clinic  # noqa: E402
from _target import load  # noqa: E402
from client import morning, reserve  # noqa: E402
from leak_check import leaks  # noqa: E402

M = load(__file__)


class TestUnreturnedPen(unittest.TestCase):
    def setUp(self):
        self.clinic = Clinic(M)
        self.addCleanup(self.clinic.close)

    def after(self, status, *form):
        """同じ間違いを、接続の数だけくり返した後でも、花子さんは予約できる"""
        for _ in range(CONNECTIONS):
            self.assertEqual(reserve(self.clinic, *form)[0], status)
        self.assertEqual(reserve(self.clinic, "花子", 2, 10), (200, "2 月 10 日に、予約しました"))

    def test_reserve(self):  # ふつうの予約は、これまでどおり入る
        self.assertEqual(reserve(self.clinic, "花子", 2, 10), (200, "2 月 10 日に、予約しました"))

    def test_many_patients(self):  # 接続の数より大勢が来ても、返しながら使うので足りる
        self.assertEqual(morning(self.clinic, 40), [200] * 40)

    def test_february_30(self):  # V16.5.3 無い日付
        self.after(400, "太郎", 2, 30)

    def test_empty_day(self):  # V16.5.3 日が空のまま
        self.after(400, "太郎", 2, None)

    def test_same_reservation(self):  # V16.5.3 データベースのエラー
        reserve(self.clinic, "太郎", 2, 10)
        self.after(409, "太郎", 2, 10)

    def test_nothing_leaks(self):  # V13.1.3 どの入力でも、借りた分は返っている
        self.assertEqual(set(leaks(M).values()), {0})


if __name__ == "__main__":
    unittest.main()
