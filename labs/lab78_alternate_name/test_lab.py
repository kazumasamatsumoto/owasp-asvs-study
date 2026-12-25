import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _members import Members  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
OWNER = "sakura-to-neko-7"
OTHER = "betsu-no-hito-55"
SECRET = "みどり町"


class TestAlternateName(unittest.TestCase):
    def setUp(self):
        self.members = Members()

    def test_other_spellings_do_not_open_hanakos_page(self):  # V1.1.1 そろえてから確かめる
        for name in ("ｈａｎａｋｏ", "hａnako", "ʰanako", "HANAKO", "ＨＡＮＡＫＯ"):
            with self.subTest(name=name):
                self.assertEqual(M.register(self.members, name, OTHER)[0], 409)
                status, text = M.login(self.members, name, OTHER)
                self.assertEqual(status, 401)
                self.assertNotIn(SECRET, text)

    def test_lookalike_letter_is_refused(self):  # V2.2.1 使える字を決める（а はキリル文字）
        self.assertEqual(M.register(self.members, "h\u0430nako", OTHER)[0], 400)

    def test_same_name_is_refused(self):
        self.assertEqual(M.register(self.members, "hanako", OTHER)[0], 409)

    def test_hanako_can_log_in(self):  # 本人は、全角のまま打っても入れる
        for name in ("hanako", "ｈａｎａｋｏ"):
            with self.subTest(name=name):
                status, text = M.login(self.members, name, OWNER)
                self.assertEqual(status, 200)
                self.assertIn(SECRET, text)

    def test_new_member_sees_own_page(self):
        self.assertEqual(M.register(self.members, "ｔａｒｏ", OTHER)[0], 200)
        status, text = M.login(self.members, "taro", OTHER)
        self.assertEqual(status, 200)
        self.assertIn("taro", text)
        self.assertNotIn(SECRET, text)

    def test_wrong_password_is_refused(self):
        self.assertEqual(M.login(self.members, "hanako", OTHER)[0], 401)


if __name__ == "__main__":
    unittest.main()
