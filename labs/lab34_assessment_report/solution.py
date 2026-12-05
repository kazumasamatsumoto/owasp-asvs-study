"""Lab 34: 診断報告書の読み方 — 小さな問い合わせ窓口（模範解答）。"""

TICKETS = {1: ("alice", "請求書を再発行してください"), 2: ("bob", "引っ越したので住所を変えたい")}
VERSION = "Toiawase/1.2.0 Python/3.9.1"  # 作り物の製品名と版


class App:
    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        headers = {"Set-Cookie": "sid=s3cr3t; Path=/; HttpOnly; Secure; SameSite=Lax"}  # ✅ 版を出さない・HttpOnly
        if path == "/ticket":
            key = int(params["id"]) if params["id"].isdigit() else 0
            owner, text = TICKETS.get(key, (None, None))
            if owner != user:
                return 404, headers, "見つかりません"  # ✅ 持ち主だけ。変な番号も同じ短い返事
            return 200, headers, text
        return 404, headers, "ありません"
