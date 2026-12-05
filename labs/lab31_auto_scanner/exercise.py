"""Lab 31: 自動スキャナで手元のラボを診てみる — 小さなブログ（ここを修正してください）。"""
import sqlite3

POSTS = [(1, "alice", "公開", "はじめての記事"), (2, "bob", "下書き", "まだ秘密の新商品")]


class App:
    def __init__(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE posts (id INTEGER, owner TEXT, state TEXT, title TEXT)")
        self.db.executemany("INSERT INTO posts VALUES (?, ?, ?, ?)", POSTS)
        self.access_log = []  # 届いたリクエスト（スキャナが何回送ったかを数える）

    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        self.access_log.append(path)
        headers = {"Content-Type": "text/html"}  # ❌ 守りのヘッダがない
        if path == "/":
            return 200, headers, '<a href="/search?q=cat">検索</a> <a href="/post?id=1">記事 1</a>'
        if path == "/search":
            return 200, headers, f"<p>{params['q']} の検索結果</p>"  # ❌ 入力をそのまま HTML に入れる
        if path == "/post":
            try:
                row = self.db.execute(f"SELECT owner, state, title FROM posts WHERE id = {params['id']}").fetchone()  # ❌ 文字をつなげて SQL を作る
            except sqlite3.Error as e:
                return 500, headers, f"エラー: {e!r}"  # ❌ DB のエラーをそのまま返す
            if row is None:
                return 404, headers, "ありません"
            return 200, headers, f"<h1>{row[2]}</h1>"  # ❌ 下書きでも、持ち主かどうかを確かめない
        if path == "/admin":  # どこからもリンクされていない管理画面
            return 200, headers, "管理画面：全員のパスワードを初期化する"  # ❌ 誰でも開ける
        return 404, headers, "ありません"
