import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _bank import HANAKO, attack, everyone, honest, wrong  # noqa: E402

M = load(__file__)


class TestHashLogin(unittest.TestCase):
    def test_owner_can_login(self):  # 本人は、今までどおり自分のパスワードで入れる
        self.assertTrue(honest(M)["login"])

    def test_wrong_password(self):  # 1 文字違えば、入れない
        self.assertFalse(wrong(M)["login"])

    def test_leaked_hash_is_not_a_key(self):  # もれたハッシュを貼り付けても、入れない。残高も減らない
        r = attack(M)
        self.assertEqual((r["login"], r["after"]), (False, r["before"]))

    def test_nobody_is_taken(self):  # ほかの会員も同じ
        r = everyone(M, 6)
        self.assertEqual((r["logins"], r["taken"]), (0, 0))

    def test_salt(self):  # 同じパスワードでも、名簿に残る形は毎回違う。パスワードそのものは残らない
        a, b = M.scramble(HANAKO), M.scramble(HANAKO)
        self.assertNotEqual(a, b)
        self.assertNotIn(HANAKO, a)


if __name__ == "__main__":
    unittest.main()
