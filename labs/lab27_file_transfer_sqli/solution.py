"""Lab 27: ファイル転送の SQL インジェクション（MOVEit Transfer の仕組み）— 模範解答。"""
import sqlite3


def make_db(files: list, admins: list) -> sqlite3.Connection:
    """メモリ上の DB を作る。files は (受け取り番号, 会社, ファイル名)、admins は (名前, API キー)。"""
    conn = sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE files (code TEXT, owner TEXT, filename TEXT)")
    conn.execute("CREATE TABLE admins (name TEXT, api_key TEXT)")
    conn.executemany("INSERT INTO files VALUES (?, ?, ?)", files)
    conn.executemany("INSERT INTO admins VALUES (?, ?)", admins)
    return conn


def receive_page(conn: sqlite3.Connection, code: str) -> list:
    """ログインなしで開ける受け取りページ。受け取り番号で、届いたファイルの一覧を返す。"""
    # ✅ 番号は ? の場所に「値」として渡す。SQL の文の形は変わらない
    sql = "SELECT owner, filename FROM files WHERE code = ?"
    return conn.execute(sql, (code,)).fetchall()
