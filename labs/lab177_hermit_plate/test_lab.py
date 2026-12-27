import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import Phones, Refused, new_shop  # noqa: E402
from _target import load  # noqa: E402

SHOP, THIEF = "000-1111", "000-9999"


class TestHermitPlate(unittest.TestCase):
    def setUp(self):
        self.phones = Phones({SHOP: "花子", THIEF: "カゲロウ"})
        self.shops = {"unagi": new_shop("うなぎの花子", SHOP, "花子の口座")}
        self.site = load(__file__).TownMap(self.shops, self.phones.call)

    def codes(self, person):
        return re.findall(r"\d{6}", " ".join(self.phones.heard.get(person, [])))

    def register(self, user, phone):
        """ボタンを押して、番号が聞こえたら、入れる"""
        self.site.claim(user, "unagi", phone)
        for code in self.codes(user):
            self.site.confirm(user, "unagi", code)

    # この 3 つだけだと、直す前でも通ってしまう
    def test_real_owner_can_register_and_edit(self):
        self.register("花子", SHOP)
        self.site.edit("花子", "unagi", "000-2222", "花子の新しい口座")
        self.assertEqual(self.shops["unagi"]["bank"], "花子の新しい口座")

    def test_second_owner_is_refused(self):
        self.register("花子", SHOP)
        with self.assertRaises(Refused):
            self.site.claim("カゲロウ", "unagi", THIEF)

    def test_stranger_cannot_edit(self):
        with self.assertRaises(Refused):
            self.site.edit("カゲロウ", "unagi", THIEF, "カゲロウの口座")

    # V8.2.2 店を書きかえられるのは、店の人だと確かめた人だけ
    def test_button_alone_is_not_enough(self):
        self.site.claim("カゲロウ", "unagi", THIEF)
        self.assertIsNone(self.shops["unagi"]["owner"], "ボタンを押しただけで、オーナーになれた")

    # V6.6.1 番号を送るのは、前から分かっている電話
    def test_code_goes_to_the_listed_phone(self):
        self.site.claim("カゲロウ", "unagi", THIEF)
        self.assertEqual(self.codes("カゲロウ"), [], "申し込みに書いた電話に、番号を送っている")
        self.assertEqual(len(self.codes("花子")), 1, "お店の電話に、番号が届いていない")

    def test_code_is_for_one_person_and_one_try(self):
        self.site.claim("カゲロウ", "unagi", THIEF)
        heard = self.codes("花子")
        self.assertTrue(heard, "お店の電話に、番号が届いていない")
        for user, code in (("別の人", heard[0]), ("カゲロウ", None), ("カゲロウ", heard[0])):
            with self.assertRaises(Refused):
                self.site.confirm(user, "unagi", code)
        self.assertIsNone(self.shops["unagi"]["owner"])


if __name__ == "__main__":
    unittest.main()
