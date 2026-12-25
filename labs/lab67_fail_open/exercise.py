"""Lab 67: 失敗したときに通してしまう — ここを修正してください。"""
from _gift import balance


def order(price: int, card: str) -> tuple[int, str]:
    """ギフト券で払う注文を受け取り、（番号, 結果）を返す。"""
    try:
        if balance(card) < price:
            return 402, "残高が足りません"
    except Exception:
        # ❌ 確かめられない日も、お客さんを待たせたくない
        pass
    return 200, "支払い済み。ケーキを発送します"
