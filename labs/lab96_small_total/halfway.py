"""Lab 96: 注文と支払いのずれ — 惜しい直し方（これでは防げない）。"""


def choose_payment(shop, order, method):  # 支払い方法を選んだときに動く
    order["method"] = method
    order["items"] = dict(shop.cart)  # 品物も、いっしょに書き直す
    order["total"] = shop.price(order["items"])
    return order["total"]  # この金額を、決済会社に頼む
