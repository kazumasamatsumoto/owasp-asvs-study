"""Lab 59: どこからでもつながるチャット — ここを修正してください。"""

MEMBERS = {"sid-hanako": "花子"}  # ログイン中の会員（Cookie の sid → 名前）


def connect(headers: dict) -> dict:
    """サポートのチャット（wss://shop.example/chat）に、つなぐときの確認。"""
    name = MEMBERS.get(headers.get("Cookie"))
    if name is None:
        return {"status": 401, "error": "ログインしてください"}
    # ❌ どのサイトのページからつないできたのかを、見ていない
    return {"status": 101, "name": name}  # 101：WebSocket に切り替える
