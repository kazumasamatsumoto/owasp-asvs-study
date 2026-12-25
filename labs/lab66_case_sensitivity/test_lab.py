import itertools
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402

M = load(__file__)


class TestCaseSensitivity(unittest.TestCase):
    def test_menu_is_open_to_everyone(self):  # だれでも見てよいページは、これまでどおり開く
        for path in ("/menu", "/Menu"):
            with self.subTest(path=path):
                self.assertEqual(M.open_page(path)[0], 200)

    def test_tencho_can_open_orders(self):  # 店長は、どの書き方でも開ける
        for path in ("/admin/orders", "/Admin/Orders"):
            with self.subTest(path=path):
                self.assertEqual(M.open_page(path, "tencho")[0], 200)

    def test_orders_are_closed_in_every_spelling(self):  # V8.2.1 書き方を変えても、店長でなければ開かない
        for letters in itertools.product(*((c, c.upper()) for c in "admin")):
            path = f"/{''.join(letters)}/orders"
            for user in (None, "hanako"):
                with self.subTest(path=path, user=user):
                    code, body = M.open_page(path, user)
                    self.assertEqual(code, 403)
                    self.assertNotIn("みなと町", body)

    def test_unknown_page(self):
        self.assertEqual(M.open_page("/nothing")[0], 404)


if __name__ == "__main__":
    unittest.main()
