"""Lab 28: Web アプリ診断の 1 日 — 小さな通販サイト（模範解答）。"""
import html

ORDERS = {101: ("alice", "本 2 冊"), 102: ("bob", "ヘッドホン")}
DB = "postgres://shop:Shop-Pass-2026@db.internal/shop"  # 作り物の接続先
SAFE = {"Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'self'; object-src 'none'; base-uri 'none'"}


class App:
    routes = ["/search", "/order", "/checkout"]

    def __init__(self):
        self.access_log = []  # どの画面に何回アクセスが来たか（依頼主が見るログ）

    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        self.access_log.append(path)
        headers = dict(SAFE)  # ✅ 守りのヘッダ（CSP）をつける
        if path == "/search":
            return 200, headers, f"<p>{html.escape(params['q'])} の検索結果</p>"  # ✅ エスケープする
        if path == "/order":
            owner, item = ORDERS.get(int(params["id"]) if params["id"].isdigit() else 0, (None, None))
            if owner != user:
                return 404, headers, "見つかりません"  # ✅ 他人の注文も、変な番号も、同じ短い返事
            return 200, headers, item
        if path == "/checkout":
            return 200, headers, "決済しました"
        return 404, headers, "ありません"
