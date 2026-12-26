import sys
import unittest
from pathlib import Path
from unicodedata import category

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _office import ERASE, NORMAL, RETURN_ONLY, Request, hanako, screen  # noqa: E402

M = load(__file__)


class TestObeyedLetter(unittest.TestCase):
    # この 2 つだけだと、直す前でも通ってしまう
    def test_normal_requests_look_the_same(self):
        for r in NORMAL:
            self.assertEqual(screen(M.show(r)), [f"{r.yen:,} 円 / {r.to} / {r.note}"])

    def test_normal_requests_are_paid(self):
        self.assertEqual([hanako(r, M.show(r)) for r in NORMAL], [r.yen for r in NORMAL])

    # V1.1.2 画面に出す直前に、画面への命令になる文字を直す
    def test_erase_order_cannot_hide_the_amount(self):
        self.assertTrue(screen(M.show(ERASE))[0].startswith("3,200,000 円 / カゲロウ商会"))
        self.assertEqual(hanako(ERASE, M.show(ERASE)), 0)

    def test_return_order_cannot_hide_the_amount(self):
        self.assertTrue(screen(M.show(RETURN_ONLY))[0].startswith("3,200,000 円 / カゲロウ商会"))
        self.assertEqual(hanako(RETURN_ONLY, M.show(RETURN_ONLY)), 0)

    def test_no_order_reaches_the_screen_from_any_field(self):
        orders = [chr(i) for i in [*range(0x20), *range(0x7F, 0xA0)]]
        for c in orders:
            for r in (Request(100, "店", f"a{c}b"), Request(100, f"a{c}b", "理由")):
                line = M.show(r)
                self.assertFalse([x for x in line if category(x) == "Cc"], repr(c))
                self.assertIn("a", line)
                self.assertIn("b", line)


if __name__ == "__main__":
    unittest.main()
