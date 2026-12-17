import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _accounts import Mailer, login, make_db, set_password  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)

HANAKO = "hanako@example.com"
EVIL = "evil@example.net"


class TestPasswordReset(unittest.TestCase):
    def setUp(self):
        self.db, self.mailer = make_db(), Mailer()

    def tearDown(self):
        self.db.close()

    def request(self, email):
        try:
            M.request_reset(self.db, self.mailer, {"email": email})
        except ValueError:
            pass  # 形の違う入力を断るのは、よい

    def test_owner_can_reset(self):  # 本人は、今までどおり再設定できる
        self.request(HANAKO)
        self.assertEqual(list(self.mailer.inbox), [HANAKO])
        link = self.mailer.inbox[HANAKO][0]
        self.assertTrue(set_password(self.db, link, "atarashii-himitsu"))
        self.assertEqual(login(self.db, HANAKO, "atarashii-himitsu"), "成功")
        self.assertFalse(set_password(self.db, link, "mou-ichido"))  # リンクは 1 回だけ

    def test_unknown_address_gets_nothing(self):
        self.request(EVIL)
        self.assertEqual(self.mailer.inbox, {})

    def test_second_address_gets_nothing(self):  # V2.2.1 宛先を 2 つ並べても、登録の無い方には届かない
        for emails in ([HANAKO, EVIL], [EVIL, HANAKO]):
            with self.subTest(emails=emails):
                self.request(emails)
                self.assertNotIn(EVIL, self.mailer.inbox)

    def test_sends_to_registered_address(self):  # 宛先は、入力ではなく DB のアドレス
        self.request("HANAKO@EXAMPLE.COM")
        self.assertEqual(list(self.mailer.inbox), [HANAKO])


if __name__ == "__main__":
    unittest.main()
