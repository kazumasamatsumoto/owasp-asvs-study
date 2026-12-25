import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab96_small_total/exercise.py',
  start: 4,
  code: `def choose_payment(shop, order, method):  # 支払い方法を選んだときに動く
    order["method"] = method
    # ❌ 合計だけを、今のかごで書き直す
    order["total"] = shop.price(shop.cart)
    return order["total"]  # この金額を、決済会社に頼む`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab96_small_total/halfway.py',
  start: 4,
  code: `def choose_payment(shop, order, method):  # 支払い方法を選んだときに動く
    order["method"] = method
    order["items"] = dict(shop.cart)  # 品物も、いっしょに書き直す
    order["total"] = shop.price(order["items"])
    return order["total"]  # この金額を、決済会社に頼む`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab96_small_total/solution.py',
  start: 4,
  code: `def choose_payment(shop, order, method):  # 支払い方法を選んだときに動く
    if order["paid"]:  # ✅ 支払いが済んだ注文は、もう変えない
        return None
    order["method"] = method
    order["items"] = dict(shop.cart)  # ✅ 品物と合計を、いっしょに書き直す
    order["total"] = shop.price(order["items"])
    return order["total"]  # この金額を、決済会社に頼む`,
};
