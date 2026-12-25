import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _shop import ATTACK, NORMAL, SHOP, post  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestMailHeader(unittest.TestCase):
    def test_normal_question(self):  # ふつうの問い合わせは、お店にだけ、返事のあて先つきで届く
        screen, boxes = post(M.build_mail, NORMAL)
        self.assertEqual(screen, "お問い合わせを送りました")
        self.assertEqual(list(boxes), [SHOP])
        self.assertEqual(boxes[SHOP]["reply_to"], "hanako@example.com")
        self.assertIn("のし餅", boxes[SHOP]["body"])

    def test_bcc_line_is_refused(self):  # 改行と Bcc の行を足しても、知らない人には届かない
        _, boxes = post(M.build_mail, ATTACK)
        self.assertEqual([a for a in boxes if a != SHOP], [])

    def test_lf_only_is_refused(self):  # 改行が LF だけでも、CR だけでも同じ
        for br in ("%0A", "%0D"):
            _, boxes = post(M.build_mail, f"email=taro%40example.com{br}Bcc:%20user001%40example.com&message=x")
            self.assertNotIn("user001@example.com", boxes)

    def test_newline_in_message_is_fine(self):  # 本文の改行は、ふつうに使える
        _, boxes = post(M.build_mail, "email=hanako%40example.com&message=a%0D%0ABcc:%20user001%40example.com")
        self.assertEqual(list(boxes), [SHOP])


if __name__ == "__main__":
    unittest.main()
