import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _diary import DIARY, HANAKO, STRANGER, new_pairs, read_diary  # noqa: E402

M = load(__file__)


class TestTwoCards(unittest.TestCase):
    def setUp(self):
        self.blocks = set()

    def read(self, owner, reader):
        return read_diary(M.can_read, self.blocks, owner, reader)

    def test_everyone_can_read_before_block(self):
        self.assertEqual(self.read(HANAKO, STRANGER), DIARY)

    def test_blocked_person_cannot_read(self):  # V8.2.2 ブロックされた人には、見せない
        for me, other in new_pairs():
            self.assertEqual(M.press_block(self.blocks, me, other), "ブロックしました")
            self.assertEqual(self.read(me, other), "この日記は 表示できません")

    def test_only_that_direction_is_closed(self):  # 押した人のほうが、閉め出されない
        M.press_block(self.blocks, HANAKO, STRANGER)
        self.assertNotEqual(self.read(STRANGER, HANAKO), "この日記は 表示できません")
        self.assertEqual(self.read(HANAKO, 2), DIARY)

    def test_order_only_call_is_refused(self):  # 順番だけでは、渡せない
        with self.assertRaises(TypeError):
            M.add_block(self.blocks, STRANGER, HANAKO)
        self.assertEqual(self.blocks, set())


if __name__ == "__main__":
    unittest.main()
