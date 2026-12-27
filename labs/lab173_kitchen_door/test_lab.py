import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import LIMIT, MEMBERS, Member, Refused, add, reopen  # noqa: E402
from _target import load  # noqa: E402

DOORS = ("app_login", "phone_login", "keitai_login")


class TestKitchenDoor(unittest.TestCase):
    def setUp(self):
        self.m = load(__file__)
        MEMBERS.clear()
        self.hanako = add(Member(2046, "花子", "4071", 386_000))

    def miss(self, door, times):
        for _ in range(times):
            with self.assertRaises(Refused):
                getattr(self.m, door)(2046, "0000")

    def stopped(self, door):
        """正しい暗証番号でも、入れないか"""
        try:
            getattr(self.m, door)(2046, "4071")
        except Refused:
            return True
        return False

    # この 4 つだけだと、直す前でも通ってしまう
    def test_right_pin_opens_every_door(self):
        for door in DOORS:
            self.assertIs(getattr(self.m, door)(2046, "4071"), self.hanako)

    def test_wrong_pin_is_refused_at_every_door(self):
        for door in DOORS:
            self.miss(door, 1)

    def test_app_stops(self):
        self.miss("app_login", LIMIT)
        self.assertTrue(self.stopped("app_login"))

    def test_a_few_misses_are_fine(self):
        for door in DOORS:
            self.miss(door, LIMIT - 1)
            self.assertIs(getattr(self.m, door)(2046, "4071"), self.hanako)

    # V6.3.4 どの入り口も、同じ強さで守る
    def test_phone_stops(self):
        self.miss("phone_login", LIMIT)
        self.assertTrue(self.stopped("phone_login"), "電話では、何回でも試せてしまう")

    def test_keitai_stops(self):
        self.miss("keitai_login", LIMIT)
        self.assertTrue(self.stopped("keitai_login"), "昔のケータイのページでは、何回でも試せてしまう")

    # 入り口ごとに別々に数えると、入り口の数だけ、多く試せる
    def test_one_count_for_all_doors(self):
        self.miss("app_login", 2)
        self.miss("phone_login", 2)
        self.miss("keitai_login", 1)
        for door in DOORS:
            self.assertTrue(self.stopped(door), "入り口ごとに、別々に数えている")

    def test_window_reopens(self):
        self.miss("phone_login", LIMIT)
        self.assertTrue(self.stopped("app_login"), "電話で止まったのに、アプリは止まっていない")
        reopen(self.hanako)
        self.assertIs(self.m.phone_login(2046, "4071"), self.hanako)


if __name__ == "__main__":
    unittest.main()
