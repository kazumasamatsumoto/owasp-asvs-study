import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import ATTACK, NORMAL, OTHER, STOCK, TOP, send  # noqa: E402

M = load(__file__)


class TestWindowRoster(unittest.TestCase):
    def test_reserve_works(self):  # リフト券の予約は、今までどおりできる
        self.assertIn("佐藤 あかり 様 リフト券 2 枚", send(M.receive, NORMAL)["reply"][0])

    def test_stock_works(self):  # 残りの枚数も、今までどおり聞ける
        self.assertEqual(send(M.receive, STOCK)["reply"], ["12/28 の リフト券は 残り 42 枚"])

    def test_command_is_refused(self):  # コマンドを動かす道具は、呼べない
        r = send(M.receive, ATTACK)
        self.assertEqual((r["people"], r["top"]), (0, TOP))

    def test_back_office_is_refused(self):  # 奥の仕事も、呼べない
        self.assertEqual(send(M.receive, OTHER)["people"], 0)

    def test_other_names_are_refused(self):  # 名簿にない名前は、どれも同じ返事で断る
        for name in ("Path", "__doc__", "Reserve", "reserve ", ""):
            with self.subTest(name=name):
                self.assertEqual(send(M.receive, {"work": name, "args": []})["reply"], ["その仕事は、窓口にありません"])


if __name__ == "__main__":
    unittest.main()
