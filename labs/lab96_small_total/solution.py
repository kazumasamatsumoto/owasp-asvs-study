"""Lab 96: 注文と支払いのずれ — 模範解答。"""


def choose_payment(shop, order, method):  # 支払い方法を選んだときに動く
    if order["paid"]:  # ✅ 支払いが済んだ注文は、もう変えない
        return None
    order["method"] = method
    order["items"] = dict(shop.cart)  # ✅ 品物と合計を、いっしょに書き直す
    order["total"] = shop.price(order["items"])
    return order["total"]  # この金額を、決済会社に頼む
