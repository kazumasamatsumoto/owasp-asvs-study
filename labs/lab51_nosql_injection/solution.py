"""Lab 51: NoSQL インジェクション — 模範解答。"""
from _db import ORDERS


def lookup_order(body: dict) -> dict:
    """注文番号と電話番号で、注文を確かめる（ログインのいらない画面）。body は届いた JSON。"""
    order_no, phone = body.get("order_no"), body.get("phone")
    # ✅ 文字列でなければ断る（辞書の {"$ne": ""} は、演算子として検索に入れない）
    if not isinstance(order_no, str) or not isinstance(phone, str):
        return {"status": 400}
    order = ORDERS.find_one({"order_no": order_no, "phone": phone})
    if order is None:
        return {"status": 404}
    return {"status": 200, "order": order}
