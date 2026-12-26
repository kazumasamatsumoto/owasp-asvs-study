import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import KEY, people, thief, use_link  # noqa: E402

M = load(__file__)
PEOPLE = people(3)


class TestMailedPassword(unittest.TestCase):
    def test_backup_with_key_gives_nothing(self):  # V11.4.2 名簿と鍵がそろっても、元に戻らない
        backup = {"members": {n: M.save(p) for n, p in PEOPLE}, "settings": {"key": KEY}}
        self.assertEqual(thief(backup), {})
        for name, password in PEOPLE:
            self.assertNotIn(password.encode(), backup["members"][name])

    def test_same_password_is_saved_differently(self):  # 同じパスワードの人が、名簿から分からない
        self.assertNotEqual(M.save("ringo-ringo-0001"), M.save("ringo-ringo-0001"))

    def test_login_still_works(self):
        name, password = PEOPLE[0]
        saved = M.save(password)
        self.assertTrue(M.check(password, saved))
        self.assertFalse(M.check(password + "x", saved))

    def test_forgot_mail_has_a_link_and_no_password(self):  # V6.4.3 元のパスワードは送らず、使い捨ての URL を送る
        name, password = PEOPLE[0]
        member = {"saved": M.save(password)}
        mail = M.forgot(member)
        self.assertNotIn(password, mail)
        token = re.search(r"https://ringo\.example/reset\?t=([\w-]{40,})", mail)
        self.assertIsNotNone(token)
        self.assertFalse(use_link(member, "wrong"))
        self.assertTrue(use_link(member, token[1]))
        self.assertFalse(use_link(member, token[1]))  # 2 回目は使えない


if __name__ == "__main__":
    unittest.main()
