import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import HANAKO, PHONES, Site, post_code, post_login, post_pay  # noqa: E402
from release_check import opened  # noqa: E402

M = load(__file__)


class TestTestCode(unittest.TestCase):
    def setUp(self):
        self.site = Site()

    def test_normal_login(self):  # 届いた番号で入って、商品券を使える（直す前でも通る）
        post_code(self.site, HANAKO)
        status, sid = post_login(M, self.site, HANAKO, self.site.outbox[-1][1])
        self.assertEqual(status, 200)
        self.assertEqual(post_pay(self.site, sid, 1000), (200, 29000))

    def test_code_works_once(self):  # 同じ番号は、2 回は使えない（直す前でも通る）
        self.site.codes[HANAKO] = {"code": "482915", "until": 300, "left": 5}
        self.assertEqual([post_login(M, self.site, HANAKO, "482915")[0] for _ in range(2)], [200, 401])

    def test_no_master_code(self):  # V15.2.3 テスト用の番号で、だれのページにも入れない
        self.assertEqual({post_login(M, self.site, p, "000000")[0] for p in PHONES}, {401})

    def test_any_env_name(self):  # 動かす場所の名前を、どう書いても、入れない
        for env in ("prod", "production", "Production", "", None):
            with self.subTest(env=env):
                self.assertEqual(opened(M, Site(env=env), HANAKO), [])

    def test_testers_can_log_in(self):  # テスト用の場所でも、送ったことにした SMS を読めば、確かめられる（直す前でも通る）
        site = Site(env="test")
        post_code(site, HANAKO)
        self.assertEqual(post_login(M, site, HANAKO, site.outbox[-1][1])[0], 200)


if __name__ == "__main__":
    unittest.main()
