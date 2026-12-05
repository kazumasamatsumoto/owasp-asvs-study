"""Lab 35: クリックジャッキング — 模範解答。"""

# ✅ 枠に入れてよいのは、自分のサイトのページだけ（古いブラウザ向けに X-Frame-Options も）
FRAME_HEADERS = {
    "Content-Security-Policy": "frame-ancestors 'self'",
    "X-Frame-Options": "SAMEORIGIN",
}


class App:
    ORIGIN = "https://notes.example"  # このアプリのオリジン（作り物）

    def __init__(self):
        self.deleted = set()

    def settings_page(self, user: str) -> dict:
        """ログイン中の user の設定画面。「アカウントを削除」ボタンがある。"""
        return {
            "status": 200,
            "headers": {"Content-Type": "text/html; charset=utf-8", **FRAME_HEADERS},
            "buttons": [{"label": "アカウントを削除", "action": "delete", "x": 520, "y": 400, "w": 240, "h": 60}],
        }

    def press(self, user: str, action: str) -> None:
        """設定画面のボタンが押された（ログイン中の Cookie つき）。"""
        if action == "delete":
            self.deleted.add(user)
