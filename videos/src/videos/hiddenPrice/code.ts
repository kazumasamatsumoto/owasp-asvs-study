import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab72_hidden_price/exercise.py',
  start: 5,
  code: `def cart_page(item: str) -> str:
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
    return 200, charge(form["item"], price)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab72_hidden_price/solution.py',
  start: 5,
  code: `def cart_page(item: str) -> str:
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
    return 200, charge(form["item"], price)`,
};
