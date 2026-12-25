import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _directory import Directory  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestLdapInjection(unittest.TestCase):
    def setUp(self):
        self.directory = Directory()

    def ask(self, uid):
        return M.is_staff(self.directory, uid)

    def test_staff(self):  # ふつうの問い合わせは、今までどおり答える
        self.assertEqual(self.ask("shacho"), "います")
        self.assertEqual(self.ask("jiro"), "いません")

    def test_extra_condition_is_not_read(self):  # V1.2.6 暗証番号の条件を足しても、当たり外れが返事に出ない
        for first in "0123456789":
            with self.subTest(first=first):
                self.assertEqual(self.ask(f"shacho)(doorPin={first}*"), "いません")

    def test_star_is_just_a_letter(self):  # V1.2.6 * は「何でもよい」にならない
        for uid in ("*", "sha*", "*)(uid=*"):
            with self.subTest(uid=uid):
                self.assertEqual(self.ask(uid), "いません")

    def test_backslash_is_just_a_letter(self):  # V1.2.6 \73 は s のこと。\ もただの文字にする
        self.assertEqual(self.ask(r"\73hacho"), "いません")


if __name__ == "__main__":
    unittest.main()
