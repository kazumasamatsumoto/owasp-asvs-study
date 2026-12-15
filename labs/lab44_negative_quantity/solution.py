"""Lab 44: 不適切な入力検証（マイナスの個数） — 模範解答。"""
ALLOWED_QTY = {str(n) for n in range(1, 11)}  # "1" から "10" まで


class Shop:
    # 画面の個数の欄。ブラウザは 1〜10 しか入れさせない（でも、リクエストは画面を通さずに送れる）
    FORM = '<input name="qty" type="number" min="1" max="10">'

    def __init__(self):
        self.price = {"headphone": 12000, "mug": 1500}  # 作り物の商品（円）
        self.stock = {"headphone": 5, "mug": 20}
        self.wallet = {"alice": 20000, "mallory": 1000}  # 店で使える残高（円）

    def order(self, user: str, cart: list) -> dict:
        # ✅ 許す個数は 1〜10 だけ。1 つでも外れたら、注文ごと断る
        if not all(qty in ALLOWED_QTY for _, qty in cart):
            return {"ok": False, "reason": "個数は 1〜10"}
        items = [(sku, int(qty)) for sku, qty in cart]
        total = sum(self.price[sku] * n for sku, n in items)
        if total > self.wallet[user]:
            return {"ok": False, "reason": "残高が足りない"}
        self.wallet[user] -= total
        for sku, n in items:
            self.stock[sku] -= n
        return {"ok": True, "total": total}
