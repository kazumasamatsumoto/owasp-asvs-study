import sys
import unittest
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402

M = load(__file__)
BEFORE = datetime(2026, 12, 28, 10, 0)
JUST_BEFORE = datetime(2026, 12, 31, 23, 59, 59)
OPEN = datetime(2027, 1, 1, 0, 0)


class TestUnlinkedPage(unittest.TestCase):
    def test_open_page(self):  # 公開中のページは、今までどおり開く
        self.assertEqual(M.open_page("/fukubukuro/2026", BEFORE)[0], 200)
        self.assertEqual(M.links(BEFORE), ["/fukubukuro/2026"])

    def test_before_open(self):  # V8.2.1 リンクが無いだけでなく、URL を直接開いても見えない
        for now in (BEFORE, JUST_BEFORE):
            with self.subTest(now=now):
                self.assertEqual(M.open_page("/fukubukuro/2027", now)[0], 404)

    def test_photo_before_open(self):  # V8.2.1 ページの中の写真も、同じように見えない
        self.assertEqual(M.open_page("/img/fukubukuro-2027.jpg", BEFORE)[0], 404)

    def test_same_answer_as_missing(self):  # 公開前のページがあることも、返事から分からない
        self.assertEqual(M.open_page("/fukubukuro/2027", BEFORE), M.open_page("/fukubukuro/2028", BEFORE))

    def test_opens_on_time(self):  # 公開の日時になったら開く
        status, body = M.open_page("/fukubukuro/2027", OPEN)
        self.assertEqual(status, 200)
        self.assertIn("福袋 2027", body)


if __name__ == "__main__":
    unittest.main()
