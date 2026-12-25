import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _site  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
MEMBER = "hanako@example.com"
STRANGER = "taro@example.com"


class TestMemberLookup(unittest.TestCase):
    def setUp(self):
        self.site = _site.Site()

    def test_forgot_reply_is_the_same(self):  # V6.3.8 文もステータスも同じ
        self.assertEqual(M.forgot_password(self.site, MEMBER), M.forgot_password(self.site, STRANGER))

    def test_member_gets_reset_mail(self):  # 本人には、これまでどおり届く
        M.forgot_password(self.site, MEMBER)
        self.assertEqual(self.site.outbox, [(MEMBER, _site.LINK)])

    def test_stranger_gets_no_reset_mail(self):
        M.forgot_password(self.site, STRANGER)
        self.assertEqual(self.site.outbox, [])

    def test_sign_up_reply_is_the_same(self):  # V6.3.8 新規登録の画面も同じ
        self.assertEqual(M.sign_up(self.site, MEMBER), M.sign_up(self.site, STRANGER))

    def test_sign_up_new_address_gets_confirm_mail(self):
        M.sign_up(self.site, STRANGER)
        self.assertEqual(self.site.outbox, [(STRANGER, _site.CONFIRM)])

    def test_sign_up_member_is_told_by_mail(self):  # 違いは、本人のメールの中だけ
        M.sign_up(self.site, MEMBER)
        self.assertEqual(self.site.outbox, [(MEMBER, _site.ALREADY)])


if __name__ == "__main__":
    unittest.main()
