import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import SUSHI, Shop, after_paid, attack, honest, while_paying  # noqa: E402

M = load(__file__)


class TestSmallTotal(unittest.TestCase):
    def test_honest_order(self):  # ふつうの注文は、今までどおり 75,000 円で 30 人前
        r = honest(M.choose_payment)
        self.assertEqual((r["delivered"], r["paid"]), (30, 75000))

    def test_reduced_cart(self):  # かごを減らして払ったら、届くのも、払った分だけ
        r = attack(M.choose_payment)
        self.assertEqual((r["delivered"], r["worth"], r["paid"]), (1, 2500, 2500))

    def test_paid_order_does_not_change(self):  # 払った後に、かごを増やして選び直しても、注文は変わらない
        r = after_paid(M.choose_payment)
        self.assertEqual((r["delivered"], r["paid"]), (1, 2500))

    def test_old_amount_is_refused(self):  # 前の画面の金額を払っても、今の合計と違えば、支払い済みにならない
        r = while_paying(M.choose_payment)
        self.assertEqual((r["accepted"], r["delivered"]), (False, 0))

    def test_order_is_a_copy(self):  # 選んだ後にかごだけを変えても、保存した注文の品物は変わらない
        shop = Shop()
        shop.cart[SUSHI] = 1
        order = shop.save_order()
        M.choose_payment(shop, order, "カード")
        shop.cart[SUSHI] = 30
        self.assertEqual((order["items"][SUSHI], order["total"], order["method"]), (1, 2500, "カード"))


if __name__ == "__main__":
    unittest.main()
