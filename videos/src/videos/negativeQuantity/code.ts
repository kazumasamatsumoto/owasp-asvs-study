import type { Snippet } from '../../parts/snippet';

export const FORM: Snippet = {
  repo: 'labs',
  file: 'lab44_negative_quantity/exercise.py',
  start: 5,
  code: `    # 画面の個数の欄。ブラウザは 1〜10 しか入れさせない（でも、リクエストは画面を通さずに送れる）
    FORM = '<input name="qty" type="number" min="1" max="10">'`,
};

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab44_negative_quantity/exercise.py',
  start: 13,
  code: `    def order(self, user: str, cart: list) -> dict:
        # ❌ 個数は画面の min="1" まかせ。サーバーは、整数にするだけで範囲を見ていない
        items = [(sku, int(qty)) for sku, qty in cart]
        total = sum(self.price[sku] * n for sku, n in items)
        if total > self.wallet[user]:
            return {"ok": False, "reason": "残高が足りない"}
        self.wallet[user] -= total
        for sku, n in items:
            self.stock[sku] -= n
        return {"ok": True, "total": total}`,
};

export const ALLOW: Snippet = {
  repo: 'labs',
  file: 'lab44_negative_quantity/solution.py',
  start: 2,
  code: `ALLOWED_QTY = {str(n) for n in range(1, 11)}  # "1" から "10" まで`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab44_negative_quantity/solution.py',
  start: 14,
  code: `    def order(self, user: str, cart: list) -> dict:
        # ✅ 許す個数は 1〜10 だけ。1 つでも外れたら、注文ごと断る
        if not all(qty in ALLOWED_QTY for _, qty in cart):
            return {"ok": False, "reason": "個数は 1〜10"}
        items = [(sku, int(qty)) for sku, qty in cart]
        total = sum(self.price[sku] * n for sku, n in items)`,
};
