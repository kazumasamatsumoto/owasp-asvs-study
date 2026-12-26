import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _points import TURNED_ON, login, new_members, tap_switch  # noqa: E402

M = load(__file__)


class TestDeadSwitch(unittest.TestCase):
    def setUp(self):
        self.members = new_members()
        self.hanako = self.members[0]

    def test_other_settings_are_saved(self):
        self.assertEqual(M.save_settings(self.hanako, {"nickname": "はなこ", "news": False}), "保存しました")
        self.assertEqual((self.hanako["nickname"], self.hanako["news"]), ("はなこ", False))

    def test_switch_off_needs_only_password(self):
        self.assertEqual(login(self.hanako, self.hanako["password"]), "ログインしました")

    def test_switch_on_works_for_everyone(self):  # V6.3.3 オンにした人は、パスワードだけでは入れない
        for m in self.members[:TURNED_ON]:
            tap_switch(M.save_settings, m)
            self.assertEqual(login(m, m["password"]), "確認コードを入れてください")
            self.assertEqual(login(m, m["password"], m["phone_code"]), "ログインしました")

    def test_unknown_item_is_not_reported_as_saved(self):  # しまえない時に「保存しました」と言わない
        before = dict(self.hanako)
        for sent in ({"login_alert": True}, {"nickname": "はなこ", "login_alert": True}, {"points": 999999}):
            self.assertNotEqual(M.save_settings(self.hanako, sent), "保存しました", sent)
            self.assertEqual(self.hanako, before, sent)


if __name__ == "__main__":
    unittest.main()
