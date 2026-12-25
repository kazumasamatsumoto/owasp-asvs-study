import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import Shop, holidays, quiet  # noqa: E402

M = load(__file__)


class TestSilentFailures(unittest.TestCase):
    def test_login_still_works(self):  # 合えば入れて、違えば入れない（直す前でも通る）
        shop = Shop()
        name = shop.names[0]
        self.assertTrue(M.login(shop, name, shop._passwords[name]))
        self.assertFalse(M.login(shop, name, "wrong"))

    def test_quiet_days_stay_quiet(self):  # ふつうの 3 日間に、警報は鳴らない（直す前でも通る）
        self.assertIsNone(quiet(M)["alarmAt"])

    def test_every_failure_is_logged(self):  # 失敗が、1 回残らず記録にある
        r = holidays(M)
        self.assertEqual(r["logged"], r["failed"])

    def test_alarm_rings_early(self):  # 1 人 1 回ずつでも、3 時間以内に気づく
        self.assertLessEqual(holidays(M)["alarmAt"] or 999, 3)

    def test_password_is_not_logged(self):  # 打ったパスワードを、記録に書かない
        shop = Shop()
        M.login(shop, shop.names[0], "himitsu-no-pw")
        self.assertNotIn("himitsu-no-pw", str(shop.log))
        self.assertEqual(shop.log[-1]["name"], shop.names[0])


if __name__ == "__main__":
    unittest.main()
