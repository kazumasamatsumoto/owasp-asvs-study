"""Lab 72: 画面から届いた値段を、そのまま信じてしまう — ここを修正してください。"""
from _shop import PRICES, charge, hidden, read_form


def cart_page(item: str) -> str:
    """注文の画面を作って、ブラウザに渡す。"""
    # ❌ 値段を、見えない欄に入れて渡す
    return hidden(item=item, price=PRICES[item])


def order(body: str) -> tuple[int, str]:
    """「注文する」を押すと、ブラウザから届く。"""
    form = read_form(body)
    if form.get("item") not in PRICES:
        return 400, "その商品はありません"
    # ❌ ブラウザから届いた値段で、支払いを済ませる
    price = int(form["price"])
    return 200, charge(form["item"], price)
