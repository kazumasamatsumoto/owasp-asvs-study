import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import KAGEROU, KAGEROU_QUOTE, go, orders  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestCommaName(unittest.TestCase):
    # この 2 つだけだと、直す前でも通ってしまう
    def test_normal_orders(self):
        for name, kind, count in orders():
            self.assertEqual(go(M, name, kind, count)[2], (name, kind, count))

    def test_changed_after_buying_is_refused(self):
        shown = go(M, "佐藤花子", "子ども", 1, change=lambda t: t.replace("1", "500"))[2]
        self.assertEqual(shown, "本物のチケットではありません")

    # V1.1.2 区切りの文字が名前に入っていても、名前のまま
    def test_delimiters_stay_in_the_name(self):
        for name in [KAGEROU, KAGEROU_QUOTE, "Smith, John", 'カゲロウ\\",大人,500,"', 'カゲロウ", "大人", 500, "', "カゲロウ\n大人\n500", "カゲロウ|大人|500", "カゲロウ\t大人\t500"]:
            self.assertEqual(go(M, name, "子ども", 1)[2], (name, "子ども", 1), msg=name)


if __name__ == "__main__":
    unittest.main()
