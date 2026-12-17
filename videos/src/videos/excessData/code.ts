import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab48_excess_data/exercise.py',
  start: 5,
  code: `def reviews_api(db, item_id: int) -> str:
    """商品のレビューを JSON で返す。ログインしていない人も呼べる。"""
    rows = db.execute(
        "SELECT * FROM reviews JOIN users USING (user_id)"
        " WHERE item_id = ? ORDER BY review_id",
        (item_id,),
    )
    # ❌ 行を丸ごと返している。画面に出さない項目も、相手に届く
    return json.dumps([dict(row) for row in rows], ensure_ascii=False)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab48_excess_data/solution.py',
  start: 5,
  code: `def reviews_api(db, item_id: int) -> str:
    """商品のレビューを JSON で返す。ログインしていない人も呼べる。"""
    # ✅ だれに見せてもよい項目だけを、名前で選ぶ
    rows = db.execute(
        "SELECT nickname, stars, comment FROM reviews JOIN users USING (user_id)"
        " WHERE item_id = ? ORDER BY review_id",
        (item_id,),
    )
    return json.dumps([dict(row) for row in rows], ensure_ascii=False)`,
};
