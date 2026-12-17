"""Lab 48: 権限のない者への機密情報の露出 — 模範解答。"""
import json


def reviews_api(db, item_id: int) -> str:
    """商品のレビューを JSON で返す。ログインしていない人も呼べる。"""
    # ✅ だれに見せてもよい項目だけを、名前で選ぶ
    rows = db.execute(
        "SELECT nickname, stars, comment FROM reviews JOIN users USING (user_id)"
        " WHERE item_id = ? ORDER BY review_id",
        (item_id,),
    )
    return json.dumps([dict(row) for row in rows], ensure_ascii=False)
