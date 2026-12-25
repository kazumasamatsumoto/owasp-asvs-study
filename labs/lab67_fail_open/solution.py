"""Lab 67: 失敗したときに通してしまう — 模範解答。"""
from _gift import balance


def order(price: int, card: str) -> tuple[int, str]:
    """ギフト券で払う注文を受け取り、（番号, 結果）を返す。"""
    try:
        left = balance(card)
    except Exception:
        # ✅ 確かめられなかったら、売らずに止める
        return 503, "確かめられません。注文は受けていません"
    if left < price:
        return 402, "残高が足りません"
    return 200, "支払い済み。ケーキを発送します"
