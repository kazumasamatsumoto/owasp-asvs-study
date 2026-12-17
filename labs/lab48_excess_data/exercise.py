"""Lab 48: 権限のない者への機密情報の露出 — ここを修正してください。"""
import json


def reviews_api(db, item_id: int) -> str:
    """商品のレビューを JSON で返す。ログインしていない人も呼べる。"""
    rows = db.execute(
        "SELECT * FROM reviews JOIN users USING (user_id)"
        " WHERE item_id = ? ORDER BY review_id",
        (item_id,),
    )
    # ❌ 行を丸ごと返している。画面に出さない項目も、相手に届く
    return json.dumps([dict(row) for row in rows], ensure_ascii=False)
