"""Lab 72: 画面から届いた値段を、そのまま信じてしまう — 模範解答。"""
from _shop import PRICES, charge, hidden, read_form


def cart_page(item: str) -> str:
    """注文の画面を作って、ブラウザに渡す。"""
    # ✅ 渡すのは、どの商品かだけ
    return hidden(item=item)


def order(body: str) -> tuple[int, str]:
    """「注文する」を押すと、ブラウザから届く。"""
    form = read_form(body)
    if form.get("item") not in PRICES:
        return 400, "その商品はありません"
    # ✅ 値段は、お店の値段表から読む（届いた値段は見ない）
    price = PRICES[form["item"]]
    return 200, charge(form["item"], price)
