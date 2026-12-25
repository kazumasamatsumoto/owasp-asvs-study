"""「ひので寿司」の出前の注文と、支払いの順番を試す場面。お店も決済会社も人も架空のもの。手元のメモリの中だけで動き、通信も支払いもしない。

- cart  … お客さんのかご。いつでも変えられる。
- order … お店に保存した注文。items（品物）は厨房が、total（合計）は決済が見る。paid は、払われた金額（まだなら 0）。
- お店は choose_payment(shop, order, method) で、支払い方法を選んだときの処理をする。返した金額が、決済会社に頼む金額になる。
"""
MENU = {"特上にぎり": 2500}
SUSHI = "特上にぎり"


class Shop:
    def __init__(self):
        self.cart = {}

    def price(self, items: dict) -> int:
        return sum(MENU[name] * count for name, count in items.items())

    def save_order(self) -> dict:
        """「注文を確認する」を押したとき。今のかごを、注文として保存する。"""
        return {"items": dict(self.cart), "total": self.price(self.cart), "method": None, "paid": 0}

    def on_paid(self, order: dict, amount: int) -> bool:
        """決済会社から「払われました」と届いたとき。合計と同じ金額なら、支払い済みにする。"""
        if not order["paid"] and amount == order["total"]:
            order["paid"] = amount
        return order["paid"] == amount

    def deliver(self, order: dict) -> int:
        """厨房。支払い済みの注文を、保存された品物のとおりに作って届ける。返すのは、届いた数。"""
        return order["items"][SUSHI] if order["paid"] else 0


def look(order: dict) -> dict:
    return {"count": order["items"][SUSHI], "total": order["total"], "paid": order["paid"]}


def result(shop: Shop, order: dict, steps: list) -> dict:
    count = shop.deliver(order)
    return {"steps": steps, "delivered": count, "worth": count * MENU[SUSHI], "paid": order["paid"]}


def honest(choose_payment) -> dict:
    """ふつうの注文。30 人前を頼んで、そのまま払う。"""
    shop = Shop()
    shop.cart[SUSHI] = 30
    order = shop.save_order()
    shop.on_paid(order, choose_payment(shop, order, "カード"))
    return result(shop, order, [look(order)])


def attack(choose_payment) -> dict:
    """30 人前で注文を保存した後、かごを 1 人前に減らしてから、支払い方法を選ぶ。"""
    shop = Shop()
    shop.cart[SUSHI] = 30
    order = shop.save_order()
    steps = [look(order)]
    shop.cart[SUSHI] = 1
    amount = choose_payment(shop, order, "カード")
    steps.append(look(order))
    shop.on_paid(order, amount)
    steps.append(look(order))
    return result(shop, order, steps)


def after_paid(choose_payment) -> dict:
    """1 人前を注文して払った後、かごを 30 人前に増やして、もう一度、支払い方法を選ぶ。払い足しはしない。"""
    shop = Shop()
    shop.cart[SUSHI] = 1
    order = shop.save_order()
    shop.on_paid(order, choose_payment(shop, order, "カード"))
    steps = [look(order)]
    shop.cart[SUSHI] = 30
    choose_payment(shop, order, "コンビニ")
    steps.append(look(order))
    return result(shop, order, steps)


def while_paying(choose_payment) -> dict:
    """1 人前の支払いの画面を開いたまま、かごを 30 人前に増やして選び直す。それから、前の画面で 1 人前の金額を払う。"""
    shop = Shop()
    shop.cart[SUSHI] = 1
    order = shop.save_order()
    amount = choose_payment(shop, order, "カード")
    shop.cart[SUSHI] = 30
    choose_payment(shop, order, "コンビニ")
    accepted = shop.on_paid(order, amount)
    return {"accepted": accepted, **result(shop, order, [look(order)])}
