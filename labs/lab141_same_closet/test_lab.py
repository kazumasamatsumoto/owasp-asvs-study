import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _payroll import Payroll, one_each  # noqa: E402

M = load(__file__)


class TestSameCloset(unittest.TestCase):
    def test_one_guess_opens_nobody(self):  # V6.2.4 全員に同じ 1 つを試しても、だれの明細も開かない
        for guess in ("Winter2026!", "Winter2026!!!!!"):
            self.assertEqual(one_each(Payroll(M.acceptable), guess), [])

    def test_common_words_are_refused(self):  # V6.2.4・V6.2.11 季節・会社の名前・本人の名前に、数字と記号を足しただけのもの
        for bad in ("Winter2026!", "Winter2026!!!!!", "Yukidoke2026!!!", "Password2026!!!", "Hanako2026!!!!!"):
            self.assertFalse(M.acceptable(bad, "hanako"), bad)

    def test_short_is_refused(self):  # V6.2.1
        self.assertFalse(M.acceptable("Kx7#pQ2!", "hanako"))

    def test_long_passphrase_is_welcome(self):  # V6.2.5・V6.2.9 大文字も数字も無くてよい。64 文字でも使える
        for good in ("mikankotatsudenwakumo", "みかんを3つこたつで食べた日曜日", "k" * 30 + "z" * 34):
            self.assertTrue(M.acceptable(good, "hanako"), good)


if __name__ == "__main__":
    unittest.main()
