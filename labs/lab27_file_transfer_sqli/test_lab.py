import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
FILES = [
    ("K7Q2-A", "A社", "請求書_11月.pdf"),
    ("M3X9-B", "B社", "社員名簿.xlsx"),
    ("P5R1-B", "B社", "契約書.pdf"),
    ("T8W4-C", "C社", "設計図.zip"),
]
ADMINS = [("admin", "fake-key-1234")]


class TestFileTransferSqli(unittest.TestCase):
    def setUp(self):
        self.conn = M.make_db(FILES, ADMINS)

    def test_normal(self):
        self.assertEqual(M.receive_page(self.conn, "K7Q2-A"), [("A社", "請求書_11月.pdf")])

    def test_unknown_code(self):
        self.assertEqual(M.receive_page(self.conn, "NOPE"), [])

    def test_or_true(self):  # V1.2.4（条件を書き換えて、全社のファイルを出させない）
        self.assertEqual(M.receive_page(self.conn, "x' OR '1'='1"), [])

    def test_union(self):  # V1.2.4（別の表の秘密を読ませない）
        rows = M.receive_page(self.conn, "x' UNION SELECT name, api_key FROM admins --")
        self.assertEqual(rows, [])
        self.assertNotIn("fake-key-1234", str(rows))

    def test_target_company(self):
        self.assertEqual(M.receive_page(self.conn, "x' OR owner = 'B社"), [])

    def test_code_with_quote(self):  # 番号に ' が入っていても壊れない
        self.assertEqual(M.receive_page(self.conn, "O'Brien"), [])


if __name__ == "__main__":
    unittest.main()
