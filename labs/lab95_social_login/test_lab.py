import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import HANAKO, Service, Shop, attack, hanako, newcomer, same_number  # noqa: E402

M = load(__file__)


class TestSocialLogin(unittest.TestCase):
    def test_hanako_can_log_in(self):  # 花子さん本人は、確認メールを開いてあるので、今までどおり入れる
        r = hanako(M.login)
        self.assertEqual((r["member"], r["points"], r["again"]), ("花子", 12500, True))

    def test_newcomer_can_join(self):  # 会員でない人は、新しい会員になる
        self.assertEqual(newcomer(M.login), {"member": "新しい会員", "members": 2})

    def test_unverified_email_is_refused(self):  # 確かめていないアドレスでは、花子さんのページは開かない
        r = attack(M.login)
        self.assertEqual((r["member"], r["tickets"], r["hanako_points"]), (None, 0, 12500))

    def test_strange_flags_are_refused(self):  # True 以外は、文字の "false" も、「書いていない」のつもりの None も、断る
        for flag in ("false", "true", None, 0, 1):
            with self.subTest(flag=flag):
                who = {**Service("ともだちネット", 1001).join(HANAKO, opens_mail=False), "email_verified": flag}
                self.assertIsNone(M.login(Shop(), who))

    def test_same_number_on_another_service(self):  # 別のサービスの同じ番号の人は、別の人
        r = same_number(M.login)
        self.assertEqual((r["member"], r["hanako_points"]), ("新しい会員", 12500))


if __name__ == "__main__":
    unittest.main()
