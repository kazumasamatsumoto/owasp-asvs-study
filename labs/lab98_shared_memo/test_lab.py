import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _office import one_by_one, together, two  # noqa: E402

M = load(__file__)


class TestSharedMemo(unittest.TestCase):
    def test_one_by_one(self):  # 1 人ずつ開けば、全員が自分の明細を見る（直す前でも通る）
        self.assertEqual(one_by_one(M)["wrong"], 0)

    def test_taro_sees_his_own(self):  # 待っている間に花子さんが来ても、太郎さんには太郎さんの明細
        taro, hanako = two(M)
        self.assertEqual((taro["shown"], hanako["shown"]), ("太郎", "花子"))

    def test_together(self):  # 240 人が次々と開いても、全員が自分の明細を見る
        self.assertEqual(together(M)["wrong"], 0)


if __name__ == "__main__":
    unittest.main()
