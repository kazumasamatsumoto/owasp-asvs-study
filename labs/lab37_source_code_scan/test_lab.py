import os
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import sast  # noqa: E402

M = load(__file__)
HERE = Path(__file__).resolve().parent


class TestShop(unittest.TestCase):
    def setUp(self):
        os.environ.pop("SHOP_ADMIN_PASSWORD", None)
        self.db = M.setup()

    def test_normal(self):
        self.assertEqual(M.find_user(self.db, "alice"), [("alice", "alice@example.com")])
        self.assertEqual(M.count_orders(self.db), 2)
        self.assertEqual(M.label("box"), "box\n")
        self.assertEqual(M.get_order(self.db, "alice", 1), "本")

    def test_sql(self):  # V1.2.4（パラメータ化したクエリ）
        self.assertEqual(M.find_user(self.db, "' OR '1'='1"), [])

    def test_shell(self):  # V1.2.5（OS コマンドに入力を混ぜない）
        self.assertEqual(M.label("box; echo HACKED"), "box; echo HACKED\n")

    def test_secret(self):  # V13.3.1（秘密をソースに書かない）
        self.assertFalse(M.is_admin("shop-admin-2024"))
        self.assertNotIn("shop-admin-2024", Path(M.__file__).read_text(encoding="utf-8"))

    def test_owner(self):  # V8.2.2（データごとの認可）— ルールの検査では見つからない
        self.assertIsNone(M.get_order(self.db, "alice", 2))

    def test_rescan_clean(self):  # 再検査で警告 0 件。誤検知の印は 1 か所だけ
        result = sast.scan(M.__file__)
        self.assertEqual(result["alerts"], [])
        self.assertEqual([a[2] for a in result["ignored"]], ["sql-fstring"])

    def test_scanner_finds(self):  # 直す前のソースに、ルールが当たる所
        rules = [a[2] for a in sast.scan(HERE / "exercise.py")["alerts"]]
        self.assertEqual(rules, ["sql-fstring", "sql-fstring", "shell-true", "hardcoded-secret"])


if __name__ == "__main__":
    unittest.main()
