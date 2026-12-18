"""Lab 51: NoSQL インジェクション — ここを修正してください。"""
from _db import ORDERS


def lookup_order(body: dict) -> dict:
    """注文番号と電話番号で、注文を確かめる（ログインのいらない画面）。body は届いた JSON。"""
    # ❌ 届いた値を、そのまま検索の条件に入れている（{"$ne": ""} のような演算子も入る）
    order = ORDERS.find_one({"order_no": body.get("order_no"), "phone": body.get("phone")})
    if order is None:
        return {"status": 404}
    return {"status": 200, "order": order}
