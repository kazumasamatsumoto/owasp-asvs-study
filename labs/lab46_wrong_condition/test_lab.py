import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


class TestWrongCondition(unittest.TestCase):
    def approve(self, login, owner):
        app = M.Expenses()
        reply = app.approve(login, owner)
        self.assertEqual(app.requests[owner]["approved_by"], login if reply["ok"] else None)
        return reply["ok"]

    # --- 「通るはずの人」と「いちばん思いつく拒否」だけのテスト。直す前のコードでも、3 つとも合格してしまう
    def test_manager_approves_staff(self):
        self.assertTrue(self.approve("alice", "bob"))

    def test_accounting_approves_staff(self):
        self.assertTrue(self.approve("carol", "bob"))

    def test_staff_cannot_approve_own(self):
        self.assertFalse(self.approve("mallory", "mallory"))

    # --- 表の全部のマスを試す（V8.1.1 で書いたルールを、そのままテストにする）
    def test_whole_table(self):  # V8.2.1・V8.2.2
        table = {
            # (だれが, だれの申請を): 承認できるか
            ("mallory", "bob"): False,  # 一般 → 他人
            ("mallory", "mallory"): False,  # 一般 → 本人
            ("alice", "bob"): True,  # 部長 → 他人
            ("alice", "alice"): False,  # 部長 → 本人
            ("carol", "bob"): True,  # 経理 → 他人
            ("carol", "carol"): False,  # 経理 → 本人
        }
        for (login, owner), want in table.items():
            with self.subTest(login=login, owner=owner):
                self.assertEqual(self.approve(login, owner), want)

    def test_unknown_role_is_refused(self):  # 後から増えた役職は、決めるまで断る
        req = {"owner": "bob", "yen": 1, "approved_by": None}
        for role in ["intern", "", "Manager", None]:
            with self.subTest(role=role):
                self.assertFalse(M.can_approve({"name": "dave", "role": role}, req))


if __name__ == "__main__":
    unittest.main()
