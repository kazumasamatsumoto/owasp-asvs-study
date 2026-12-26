import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _shops import CAKE, World, Shop, morning, one_night, write  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestReplyForever(unittest.TestCase):
    @classmethod
    def setUpClass(cls):  # 一晩を 1 回だけ動かして、みんなで使う
        cls.world, cls.cake, cls.flower = one_night(M.auto_reply)
        cls.confirmed = morning(cls.cake)

    def ask(self, *mails):
        world = World()
        shop = Shop(world, CAKE, M.auto_reply)
        for mail in mails:
            world.post(mail)
        world.run_until(1)
        return shop, [reply for _, reply in world.queue]

    def test_customers_get_a_reply(self):  # ふつうのお客さんには、これまでどおり返事をする
        _, replies = self.ask(*(write(f"{who}@mail.example", CAKE, "箱の大きさは？") for who in ("hanako", "taro")))
        self.assertEqual([r["To"] for r in replies], ["hanako@mail.example", "taro@mail.example"])

    def test_stops_with_any_partner(self):  # V2.4.1 印を付けない自動返信が相手でも、一晩で 1 通
        self.assertEqual(self.cake.sent - self.confirmed, 1)

    def test_morning_mails_go_out(self):  # V2.4.1 朝の 60 人の確認メールが、全部送れる
        self.assertEqual(self.confirmed, 60)

    def test_no_reply_to_automatic_mail(self):  # RFC 3834 自動のメールには、返事をしない
        mail = write("yasumi@mail.example", CAKE, "休みをいただいています")
        mail["Auto-Submitted"] = "auto-replied"
        self.assertEqual(self.ask(mail)[1], [])

    def test_says_it_is_automatic(self):  # RFC 3834 自分の返事にも、「自動返信です」の印を付ける
        _, (reply,) = self.ask(write("hanako@mail.example", CAKE, "箱の大きさは？"))
        self.assertEqual(reply["Auto-Submitted"], "auto-replied")


if __name__ == "__main__":
    unittest.main()
