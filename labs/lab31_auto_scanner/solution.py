"""Lab 31: 自動スキャナで手元のラボを診てみる — 小さなブログ（模範解答）。"""
import html
import sqlite3

POSTS = [(1, "alice", "公開", "はじめての記事"), (2, "bob", "下書き", "まだ秘密の新商品")]
SAFE = {"Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'self'; object-src 'none'; base-uri 'none'"}


class App:
    def __init__(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE posts (id INTEGER, owner TEXT, state TEXT, title TEXT)")
        self.db.executemany("INSERT INTO posts VALUES (?, ?, ?, ?)", POSTS)
        self.access_log = []  # 届いたリクエスト（スキャナが何回送ったかを数える）

    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        self.access_log.append(path)
        headers = dict(SAFE)  # ✅ 守りのヘッダ（CSP）をつける
        if path == "/":
            return 200, headers, '<a href="/search?q=cat">検索</a> <a href="/post?id=1">記事 1</a>'
        if path == "/search":
            return 200, headers, f"<p>{html.escape(params['q'])} の検索結果</p>"  # ✅ エスケープする
        if path == "/post":
            row = self.db.execute("SELECT owner, state, title FROM posts WHERE id = ?", (params["id"],)).fetchone()  # ✅ プレースホルダ
            if row is None or (row[1] == "下書き" and row[0] != user):
                return 404, headers, "ありません"  # ✅ 他人の下書きは、無いのと同じ返事
            return 200, headers, f"<h1>{html.escape(row[2])}</h1>"
        if path == "/admin":
            if user != "admin":
                return 403, headers, "権限がありません"  # ✅ 管理者だけ
            return 200, headers, "管理画面：全員のパスワードを初期化する"
        return 404, headers, "ありません"
