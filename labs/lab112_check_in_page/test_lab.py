import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import HANAKO, make_rows  # noqa: E402
from leak_check import leaked  # noqa: E402

M = load(__file__)


class TestCheckInPage(unittest.TestCase):
    def setUp(self):
        self.rows = make_rows()
        self.hanako = next(r for r in self.rows if r["no"] == HANAKO)

    def test_page_has_form(self):  # ページは、だれでも開ける（直す前でも通る）
        html = M.get_page(self.rows)
        self.assertIn('id="no"', html)
        self.assertIn('id="code"', html)

    def test_no_names_in_page(self):  # V15.3.1 確かめる前のページに、名前も結果も入れない
        self.assertEqual(leaked(M, self.rows)["names"], 0)
        self.assertNotIn("不合格", M.get_page(self.rows))

    def test_no_codes_in_page(self):  # 暗証番号も入れない
        self.assertEqual(leaked(M, self.rows)["codes"], 0)

    def test_owner_sees_own(self):  # 本人は、自分の結果だけが見える
        status, body = M.post_show(self.rows, HANAKO, self.hanako["code"])
        self.assertEqual((status, body), (200, {"name": "花子", "result": "合格"}))

    def test_wrong_code(self):  # V8.3.1 確かめるのはサーバー。違う番号には、何も返さない
        for no, code in ((HANAKO, ""), (HANAKO, "00000000"), (HANAKO, "あ"), (HANAKO, self.rows[0]["code"]), ("9999", "00000000")):
            with self.subTest(no=no, code=code):
                self.assertEqual(M.post_show(self.rows, no, code), (403, {}))


if __name__ == "__main__":
    unittest.main()
