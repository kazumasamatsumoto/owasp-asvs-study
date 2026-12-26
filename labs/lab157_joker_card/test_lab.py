import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import CODES, HANAKO, WRONG, grab, open_shop, seat  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestJokerCard(unittest.TestCase):
    # この 3 つだけだと、直す前でも通ってしまう
    def test_right_codes_in_upper_or_lower_case(self):
        db = open_shop()
        for i, code in enumerate(CODES[:240]):
            self.assertEqual(M.claim(db, code.lower() if i % 2 else code, f"客{i}"), seat(i))

    def test_wrong_codes_and_sql_are_refused(self):
        for text in WRONG:
            with self.assertRaises(ValueError, msg=text):
                M.claim(open_shop(), text, "カゲロウ")

    def test_same_code_twice_is_refused(self):
        db = open_shop()
        M.claim(db, CODES[HANAKO], "花子")
        with self.assertRaises(ValueError):
            M.claim(db, CODES[HANAKO], "カゲロウ")

    # V1.3.3 「何にでも当てはまる文字」を、ただの文字として扱う
    def test_wildcards_match_nothing(self):
        for text in ["%", "%%", "%-%", "_________", "____-____", CODES[HANAKO][0] + "%", CODES[HANAKO][:-1] + "_"]:
            got, db = grab(M.claim, text)
            self.assertEqual(got, [], msg=text)
            self.assertEqual(M.claim(db, CODES[HANAKO], "花子"), seat(HANAKO))


if __name__ == "__main__":
    unittest.main()
