"""Lab 96: 注文と支払いのずれ — ここを修正してください。"""


def choose_payment(shop, order, method):  # 支払い方法を選んだときに動く
    order["method"] = method
    # ❌ 合計だけを、今のかごで書き直す
    order["total"] = shop.price(shop.cart)
    return order["total"]  # この金額を、決済会社に頼む
