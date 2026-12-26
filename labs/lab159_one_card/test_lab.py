import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import HANAKO, KAGEROU, PHONE, members, morning, received, start  # noqa: E402
from _target import load  # noqa: E402


class TestOneCard(unittest.TestCase):
    def setUp(self):
        self.m = load(__file__)  # 前のテストで原本が変わっていても、持ち越さない

    # この 3 つだけだと、直す前でも通ってしまう
    def test_everyone_starts_with_support(self):
        homes = start(self.m, members())
        self.assertTrue(all(h["notify"] == ["サポート係"] for h in homes.values()))

    def test_one_home_can_add(self):
        homes = start(self.m, [HANAKO])
        self.m.add_notify(homes, HANAKO, HANAKO, "おじいちゃんのスマホ")
        self.assertEqual(homes[HANAKO]["notify"], ["サポート係", "おじいちゃんのスマホ"])

    def test_other_home_is_refused(self):
        homes = start(self.m, [HANAKO, KAGEROU])
        with self.assertRaises(PermissionError):
            self.m.add_notify(homes, KAGEROU, HANAKO, PHONE)
        self.assertEqual(homes[HANAKO]["notify"], ["サポート係"])

    # V8.4.1 自分の家に足しても、ほかの家は変わらない
    def test_adding_does_not_change_other_homes(self):
        names = members() + [KAGEROU]
        homes = start(self.m, names)
        self.m.add_notify(homes, KAGEROU, KAGEROU, PHONE)
        self.assertEqual({name for _, name in received(homes, morning(names), PHONE)}, {KAGEROU})
        self.assertEqual(homes[HANAKO]["notify"], ["サポート係"])

    # V8.4.1 後から申し込んだ家も、初めの通知先のまま
    def test_later_homes_start_clean(self):
        homes = start(self.m, [KAGEROU])
        self.m.add_notify(homes, KAGEROU, KAGEROU, PHONE)
        self.m.join(homes, "あした申し込む人")
        self.assertEqual(homes["あした申し込む人"]["notify"], ["サポート係"])


if __name__ == "__main__":
    unittest.main()
