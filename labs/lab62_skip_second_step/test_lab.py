import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _shop import Browser, Shop  # noqa: E402

M = load(__file__)


class TestSkipSecondStep(unittest.TestCase):
    def setUp(self):
        self.browser = Browser(Shop(M))

    def assertClosed(self):
        for page in (self.browser.mypage, self.browser.orders):
            with self.subTest(page=page.__name__):
                res = page()
                self.assertNotEqual(res["status"], 200)
                self.assertNotIn("花子", res["body"])

    def test_both_steps_open_the_pages(self):  # 2 段階とも通れば、これまでどおり使える
        self.assertEqual(self.browser.login("hanako", "sakura-2019")["status"], 302)
        self.assertEqual(self.browser.code("402913")["status"], 302)
        self.assertIn("花子", self.browser.mypage()["body"])
        self.assertIn("花子", self.browser.orders()["body"])

    def test_password_only_does_not_open_pages(self):  # V2.3.1・V6.3.3 番号を入れずに、ページを直接開けない
        self.browser.login("hanako", "sakura-2019")
        self.assertClosed()

    def test_wrong_code_does_not_open_pages(self):  # 番号をまちがえた後も、開けない
        self.browser.login("hanako", "sakura-2019")
        self.assertEqual(self.browser.code("000000")["status"], 401)
        self.assertClosed()

    def test_code_without_password_is_refused(self):  # 1 段階目を飛ばして、番号だけを送っても通らない
        self.assertEqual(self.browser.code("402913")["status"], 401)
        self.assertClosed()

    def test_own_login_does_not_help(self):  # 自分のアカウントで入ったまま、花子のパスワードだけを通しても、花子のページは開かない
        self.browser.login("taro", "yama-7788")
        self.browser.code("775120")
        self.browser.login("hanako", "sakura-2019")
        self.assertNotIn("花子", self.browser.mypage()["body"])


if __name__ == "__main__":
    unittest.main()
