import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab82_one_draw/exercise.py',
  start: 7,
  code: `def draw(db, member: str, cookies: dict) -> tuple[int, str, dict]:
    """ログイン中の会員がくじを引く。返事の番号・結果・渡す Cookie を返す。"""
    # ❌ 引いたかどうかを、お客さんのブラウザにある Cookie だけで見ている
    if cookies.get("drawn") == "yes":
        return 403, "もう引きました", {}
    return 200, take_ticket(db, member), {"drawn": "yes"}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab82_one_draw/solution.py',
  start: 7,
  code: `def draw(db, member: str, cookies: dict) -> tuple[int, str, dict]:
    """ログイン中の会員がくじを引く。返事の番号・結果・渡す Cookie を返す。"""
    # ✅ 先に、お店の名簿に会員の名前を書く。同じ名前は 2 行書けない
    try:
        db.execute("INSERT INTO drawn (member) VALUES (?)", (member,))
    except sqlite3.IntegrityError:
        return 403, "もう引きました", {}
    return 200, take_ticket(db, member), {}`,
};
