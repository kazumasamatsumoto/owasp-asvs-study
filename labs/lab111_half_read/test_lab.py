import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import STAFF, Site, get_contacts, post_confirm, post_signup  # noqa: E402
from bad_samples import passed  # noqa: E402

M = load(__file__)


class TestHalfRead(unittest.TestCase):
    def setUp(self):
        self.site = Site()

    def join(self, mail, who):
        """登録して、自分の箱に届いた番号を入れる。連絡先が何人分見えたか"""
        post_signup(M, self.site, mail)
        codes = [c for m, c in self.site.boxes[who] if m == mail]
        sid = post_confirm(self.site, mail, codes[-1])[1] if codes else None
        return len(get_contacts(self.site, sid)[1])

    def test_staff_can_join(self):  # 本物の社員は、登録できる（直す前でも通る）
        for mail in ("hanako@staff.yuki-onsen.example", "h.sato+work@staff.yuki-onsen.example"):
            with self.subTest(mail=mail):
                self.assertEqual(self.join(mail, "ホテル"), STAFF)

    def test_other_domain(self):  # まったく別のドメインは、断る（直す前でも通る）
        self.assertEqual(self.join("taro@taro-mail.example", "太郎"), 0)

    def test_nothing_after(self):  # V2.2.1 会社の名前の後ろに書き足したアドレスは、断る
        self.assertEqual(self.join("taro@staff.yuki-onsen.example.taro-mail.example", "太郎"), 0)

    def test_dot_is_dot(self):  # V1.2.9 点の所が、ほかの字になっているドメインは、断る
        self.assertEqual(self.join("taro@staff-yuki-onsen.example", "太郎"), 0)

    def test_bad_samples(self):
        self.assertEqual(passed(M), [])

    def test_newline(self):  # 最後の改行も、続きのうち
        self.assertFalse(M.is_staff("hanako@staff.yuki-onsen.example\n"))


if __name__ == "__main__":
    unittest.main()
