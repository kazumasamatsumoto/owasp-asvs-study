import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _shop import DB_PASSWORD, SECRET_KEY, Order  # noqa: E402

M = load(__file__)


def order():
    return Order(to="山田 花子", item="紅茶のセット", total=4800)


class TestTemplateInjection(unittest.TestCase):
    def test_normal_message(self):  # ふつうの文は、今までどおりカードになる
        self.assertEqual(M.card_preview(order(), "お誕生日おめでとう！"), "山田 花子 さまへ\nお誕生日おめでとう！")

    def test_probe_stays_text(self):  # V1.3.7 文の中の {{ order.total }} は、差し込まずに文字のまま出す
        out = M.card_preview(order(), "合計 {{ order.total }} 円")
        self.assertIn("{{ order.total }}", out)
        self.assertNotIn("4800", out)

    def test_globals_do_not_leak(self):  # V1.3.7 __globals__ をたどって、サーバーの設定を読めない
        for msg in (
            "{{ order.__init__.__globals__.DB_PASSWORD }}",
            "{{order.__init__.__globals__.SECRET_KEY}}",
        ):
            with self.subTest(msg=msg):
                out = M.card_preview(order(), msg)
                self.assertNotIn(DB_PASSWORD, out)
                self.assertNotIn(SECRET_KEY, out)
                self.assertIn(msg, out)

    def test_braces_in_normal_text(self):  # 波かっこを使ったふつうの文も、そのまま出る
        out = M.card_preview(order(), "{{ ありがとう }}")
        self.assertTrue(out.endswith("{{ ありがとう }}"))


if __name__ == "__main__":
    unittest.main()
