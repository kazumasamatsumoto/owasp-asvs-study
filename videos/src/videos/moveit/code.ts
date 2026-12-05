import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab27_file_transfer_sqli/exercise.py',
  start: 15,
  code: `def receive_page(conn: sqlite3.Connection, code: str) -> list:
    """ログインなしで開ける受け取りページ。受け取り番号で、届いたファイルの一覧を返す。"""
    # ❌ 利用者が送った番号を、そのまま SQL の文に埋め込む
    sql = f"SELECT owner, filename FROM files WHERE code = '{code}'"
    return conn.execute(sql).fetchall()`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab27_file_transfer_sqli/solution.py',
  start: 15,
  code: `def receive_page(conn: sqlite3.Connection, code: str) -> list:
    """ログインなしで開ける受け取りページ。受け取り番号で、届いたファイルの一覧を返す。"""
    # ✅ 番号は ? の場所に「値」として渡す。SQL の文の形は変わらない
    sql = "SELECT owner, filename FROM files WHERE code = ?"
    return conn.execute(sql, (code,)).fetchall()`,
};
