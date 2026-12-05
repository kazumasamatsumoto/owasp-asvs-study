"""Lab 28: Web アプリ診断の 1 日 — 小さな通販サイト（ここを修正してください）。"""

ORDERS = {101: ("alice", "本 2 冊"), 102: ("bob", "ヘッドホン")}
DB = "postgres://shop:Shop-Pass-2026@db.internal/shop"  # 作り物の接続先


class App:
    routes = ["/search", "/order", "/checkout"]

    def __init__(self):
        self.access_log = []  # どの画面に何回アクセスが来たか（依頼主が見るログ）

    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        self.access_log.append(path)
        headers = {"Content-Type": "text/html"}  # ❌ 守りのヘッダがない
        if path == "/search":
            return 200, headers, f"<p>{params['q']} の検索結果</p>"  # ❌ 入力をそのまま HTML に入れる
        if path == "/order":
            try:
                owner, item = ORDERS[int(params["id"])]
            except Exception as e:
                return 500, headers, f"エラー: {e!r} 接続先 {DB}"  # ❌ 中の情報を返す
            return 200, headers, item  # ❌ 持ち主かどうかを確かめない
        if path == "/checkout":
            return 200, headers, "決済しました"
        return 404, headers, "ありません"
