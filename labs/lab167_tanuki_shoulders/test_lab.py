import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import Person, login, new_zoo, open_all, use_link  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)
EVIL = "kagerou@evil.example"


class TestTanukiShoulders(unittest.TestCase):
    def setUp(self):
        self.boss, self.keeper = Person("園長", "園長"), Person("飼育員", "飼育員")
        self.kagerou, self.hanako, self.guide = Person("カゲロウ", "売店"), Person("花子", "売店"), Person("案内", "案内")
        self.zoo = new_zoo(self.boss, self.keeper, self.kagerou, self.hanako, self.guide)

    # この 4 つだけだと、直す前でも通ってしまう
    def test_clerk_can_edit_the_list(self):
        m.edit_contact(self.zoo, self.kagerou, self.hanako, "hanako2@zoo.example")
        m.edit_contact(self.zoo, self.kagerou, self.guide, "guide2@zoo.example")
        self.assertEqual([self.hanako.email, self.guide.email], ["hanako2@zoo.example", "guide2@zoo.example"])

    def test_reset_link_goes_to_the_owner_only(self):
        m.send_reset(self.zoo, self.kagerou, self.boss)
        self.assertEqual(list(self.zoo.inbox), [self.boss.email])
        use_link(self.zoo, self.zoo.inbox[self.boss.email][-1], "new-password")
        self.assertIs(login(self.zoo, "園長", "new-password"), self.boss)

    def test_other_roles_are_refused(self):
        with self.assertRaises(PermissionError):
            m.edit_contact(self.zoo, self.guide, self.hanako, EVIL)
        with self.assertRaises(PermissionError):
            m.send_reset(self.zoo, self.guide, self.hanako)
        with self.assertRaises(PermissionError):
            open_all(self.zoo, self.kagerou)

    def test_director_can_edit_everyone(self):
        for person in (self.boss, self.keeper, self.kagerou):
            m.edit_contact(self.zoo, self.boss, person, "new@zoo.example")
            self.assertEqual(person.email, "new@zoo.example")

    # V8.2.2 2 つの仕事をつなげても、自分より強い人には、なれない
    def test_clerk_cannot_become_director(self):
        for target in (self.boss, self.keeper):
            before = target.email
            with self.assertRaises(PermissionError):
                m.edit_contact(self.zoo, self.kagerou, target, EVIL)
            m.send_reset(self.zoo, self.kagerou, target)
            self.assertEqual(target.email, before)
            self.assertNotIn(EVIL, self.zoo.inbox)

    # V6.3.7 メールが変わったことを、前のメールに知らせる
    def test_old_address_is_told(self):
        old = self.hanako.email
        m.edit_contact(self.zoo, self.kagerou, self.hanako, "hanako2@zoo.example")
        self.assertEqual(len(self.zoo.inbox.get(old, [])), 1)


if __name__ == "__main__":
    unittest.main()
