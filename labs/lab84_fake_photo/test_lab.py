import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _chat import UNKNOWN, File, Pc, fake_photo, photo, renamed  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestFakePhoto(unittest.TestCase):
    def setUp(self):
        self.pc = Pc()

    def test_real_files(self):  # 本物の写真と書類は、今までどおり開ける
        self.assertEqual(M.show(photo()), "写真")
        self.assertEqual(M.tap(self.pc, photo()), "写真アプリで表示")
        pdf = File("menu.PDF", "application/pdf", b"%PDF-1.7")
        self.assertEqual(M.show(pdf), "書類")
        self.assertEqual(M.tap(self.pc, pdf), "書類アプリで表示")

    def test_fake_photo(self):  # V5.2.2 写真と名乗るプログラムを、写真と表示しない・動かさない
        for name in ("nenga.exe", "nenga.jpg.exe", "nenga.EXE"):
            f = File(name, "image/jpeg", fake_photo().data)
            self.assertEqual(M.show(f), UNKNOWN)
            self.assertEqual(M.tap(self.pc, f), "開きません")
        self.assertEqual(self.pc.stolen, 0)

    def test_renamed(self):  # V5.2.2 名前だけ .jpg にしても、中身が写真でなければ開かない
        self.assertEqual(M.show(renamed()), UNKNOWN)
        self.assertEqual(M.tap(self.pc, renamed()), "開きません")


if __name__ == "__main__":
    unittest.main()
