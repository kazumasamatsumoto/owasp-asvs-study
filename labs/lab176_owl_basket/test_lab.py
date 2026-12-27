import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import Refused, open_at_home, pack  # noqa: E402
from _target import load  # noqa: E402

CLEAN, VIRUS = "夏まつりの、出店の申し込み書".encode(), b"form " * 20 + b"SAMPLE-VIRUS-A"


class TestOwlBasket(unittest.TestCase):
    def setUp(self):
        self.shelf = load(__file__).Shelf()

    def assertRefused(self, message, data):
        try:
            self.shelf.post("夏まつり", data)
        except Refused:
            self.assertEqual(self.shelf.items, {})
            return
        self.fail(message)

    # この 3 つだけだと、直す前でも通ってしまう
    def test_clean_file_is_posted(self):
        data = pack("form.txt", CLEAN)
        self.assertEqual(self.shelf.post("夏まつり", data), "検査ずみ ウイルス 0 件")
        self.assertEqual(self.shelf.items, {"夏まつり": data})

    def test_virus_is_found(self):
        self.assertRefused("ウイルスの入った ZIP が、置けた", pack("form.txt", VIRUS))

    def test_locked_and_other_method_open_at_home(self):
        self.assertEqual(open_at_home(pack("form.txt", VIRUS, word=b"1234"), b"1234"), ["見本のウイルス A"])
        self.assertEqual(open_at_home(pack("form.txt", VIRUS, method=9)), ["見本のウイルス A"])

    # V5.4.3・V16.5.3 調べられなかった物を、「0 件」にしない
    def test_locked_zip_is_not_zero(self):
        self.assertRefused("合言葉つきで調べられない ZIP に、「0 件」の札が付いた", pack("form.txt", VIRUS, word=b"1234"))

    def test_unknown_method_is_not_zero(self):
        self.assertRefused("縮め方を知らなくて調べられない ZIP に、「0 件」の札が付いた", pack("form.txt", VIRUS, method=9))

    def test_broken_zip_is_not_zero(self):
        self.assertRefused("こわれていて調べられない ZIP に、「0 件」の札が付いた", pack("form.txt", VIRUS)[:-30])

    def test_reason_is_still_logged(self):
        try:
            self.shelf.post("夏まつり", pack("form.txt", CLEAN, word=b"1234"))
        except Refused:
            pass
        self.assertEqual(len(self.shelf.log), 1)


if __name__ == "__main__":
    unittest.main()
