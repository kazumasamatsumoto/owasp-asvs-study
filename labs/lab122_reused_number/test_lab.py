import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _diary import december, join, login, my_page, write  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestReusedNumber(unittest.TestCase):
    def setUp(self):
        self.db, self.hanako, self.old_phone = december(M)

    def test_diary_works(self):  # 退会するまでは、自分の日記が読める
        self.assertEqual(len(my_page(self.db, self.old_phone)["diary"]), 31)

    def test_new_member_starts_empty(self):  # 新しく入った人の日記は、空から始まる
        M.leave(self.db, self.hanako)
        self.assertEqual(my_page(self.db, login(self.db, join(self.db, "太郎")))["diary"], [])

    def test_number_is_not_reused(self):  # 退会した人の番号を、次の人に使わない
        M.leave(self.db, self.hanako)
        self.assertNotEqual(join(self.db, "太郎"), self.hanako)

    def test_old_phone_is_logged_out(self):  # V7.4.2 退会した人のログインの印で、だれのページも開かない
        M.leave(self.db, self.hanako)
        write(self.db, join(self.db, "太郎"), "2027-01-01", "きょうから日記")
        self.assertIsNone(my_page(self.db, self.old_phone))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM logins").fetchone()[0], 0)

    def test_nothing_is_left(self):  # V14.2.7 要らなくなった日記は、残さない。ほかの会員の日記は、消さない
        M.leave(self.db, self.hanako)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM diary WHERE member_id = ?", (self.hanako,)).fetchone()[0], 0)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM diary").fetchone()[0], 51)


if __name__ == "__main__":
    unittest.main()
