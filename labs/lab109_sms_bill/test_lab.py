import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import HOUR, Site, post_code  # noqa: E402

M = load(__file__)
HANAKO = "+819000000001"


class TestSmsBill(unittest.TestCase):
    def setUp(self):
        self.site = Site()

    def attack(self, phones):
        """1 秒に 1 回、1 時間押し続ける"""
        for i in range(HOUR):
            post_code(M, self.site, phones[i % len(phones)])
            self.site.now += 1

    def test_normal_sign_up(self):  # ふだんの会員登録。届かなかったときの送り直しもできる（直す前でも通る）
        self.assertEqual([post_code(M, self.site, HANAKO) for _ in range(3)], [200] * 3)

    def test_busy_hour(self):  # 混んでいる 1 時間に、30 人が登録できる（直す前でも通る）
        self.assertEqual([post_code(M, self.site, f"+8190001{i:05}") for i in range(30)], [200] * 30)

    def test_same_number(self):  # V2.4.1 同じ番号へ、何通も送らせない
        self.attack([HANAKO])
        self.assertLessEqual(len(self.site.times), 6)

    def test_many_numbers_abroad(self):  # V2.4.1 番号を変えながら押し続けられても、料金がふくらまない
        self.attack([f"+99900{i:06}" for i in range(HOUR)])
        self.assertLessEqual(self.site.yen, 1000)
        self.assertEqual(post_code(M, self.site, HANAKO), 200)  # ふつうのお客さんは登録できる

    def test_many_numbers_in_japan(self):  # 国内の番号を次々に変えられても、お店全体の上限で止まる
        self.attack([f"+8190002{i:05}" for i in range(HOUR)])
        self.assertLessEqual(self.site.yen, 1000)

    def test_limit_ends(self):  # 上限に届いても、1 時間たてばまた送れる（直す前でも通る）
        self.attack([f"+8190002{i:05}" for i in range(HOUR)])
        self.site.now += HOUR
        self.assertEqual(post_code(M, self.site, HANAKO), 200)


if __name__ == "__main__":
    unittest.main()
