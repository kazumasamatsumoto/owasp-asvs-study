"""Lab 34: 診断報告書の読み方 — 小さな問い合わせ窓口（ここを修正してください）。"""

TICKETS = {1: ("alice", "請求書を再発行してください"), 2: ("bob", "引っ越したので住所を変えたい")}
VERSION = "Toiawase/1.2.0 Python/3.9.1"  # 作り物の製品名と版


class App:
    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        headers = {"Server": VERSION, "Set-Cookie": "sid=s3cr3t; Path=/"}  # ❌ 版を出す・HttpOnly がない
        if path == "/ticket":
            try:
                owner, text = TICKETS[int(params["id"])]
            except Exception as e:
                return 500, headers, f"エラー: {e!r} (tickets.py 42 行目)"  # ❌ 中の情報を返す
            return 200, headers, text  # ❌ 持ち主かどうかを確かめない
        return 404, headers, "ありません"
