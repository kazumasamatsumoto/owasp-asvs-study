import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _update import FAKE, OLD, OLD_SIGN, PC, REAL_SIGN, THIEF_SIGN, Server  # noqa: E402

M = load(__file__)


class TestFakeUpdate(unittest.TestCase):
    def setUp(self):
        self.pc = PC("2.0")

    def test_real_update(self):  # 本物の新しい版は、今までどおり入る
        self.assertEqual(M.update("2.0", Server(), self.pc), "2.1 に更新しました")
        self.assertEqual((self.pc.version, self.pc.leaked), ("2.1", 0))

    def test_already_latest(self):
        self.assertEqual(M.update("2.1", Server(), self.pc), "最新です")

    def test_fake_is_not_run(self):  # 署名なし・本物の署名の使い回し・攻撃者の鍵の署名は、どれも入れない
        for sign in ("", REAL_SIGN, THIEF_SIGN):
            with self.subTest(sign=sign[:8]):
                self.assertNotIn("更新しました", M.update("2.0", Server("2.1", FAKE, sign), self.pc))
                self.assertEqual((self.pc.version, self.pc.leaked), ("2.0", 0))

    def test_old_version_is_not_run(self):  # 本物の古い版を「2.1」と偽って渡されても、戻らない
        M.update("2.0", Server("2.1", OLD, OLD_SIGN), self.pc)
        self.assertEqual(self.pc.version, "2.0")


if __name__ == "__main__":
    unittest.main()
