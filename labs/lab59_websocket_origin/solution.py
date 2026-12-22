"""Lab 59: どこからでもつながるチャット — 模範解答。"""

MEMBERS = {"sid-hanako": "花子"}  # ログイン中の会員（Cookie の sid → 名前）
ALLOWED = {"https://shop.example"}  # つないでよいサイト


def connect(headers: dict) -> dict:
    """サポートのチャット（wss://shop.example/chat）に、つなぐときの確認。"""
    # ✅ どのサイトのページからかを、一覧とまるごと比べる
    if headers.get("Origin") not in ALLOWED:
        return {"status": 403, "error": "このサイトからはつなげません"}
    name = MEMBERS.get(headers.get("Cookie"))
    if name is None:
        return {"status": 401, "error": "ログインしてください"}
    return {"status": 101, "name": name}  # 101：WebSocket に切り替える
