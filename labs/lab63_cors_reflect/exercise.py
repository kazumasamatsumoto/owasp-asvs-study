"""Lab 63: 名乗ったサイトをそのまま許可する CORS — ここを修正してください。"""

MEMBERS = {"sid-hanako": "花子さん　みなと町 1-2-3"}  # ログイン中の会員（Cookie の sid → 会員の情報）


def cors(origin: str | None) -> dict:
    """「この返事を、どのサイトのページに読ませてよいか」のヘッダを作る。"""
    # ❌ 名乗ってきたサイトの名前を、そのまま書いている
    return {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Credentials": "true",  # Cookie 付きの返事も読ませる
    }


def me(request: dict) -> dict:
    """会員の情報を返す API（https://api.shop.example/me）。"""
    headers = {"Vary": "Origin", **cors(request.get("Origin"))}  # Vary：Origin ごとに返事が違う、とキャッシュに伝える
    member = MEMBERS.get(request.get("Cookie"))
    if member is None:
        return {"status": 401, "headers": headers, "body": "ログインしてください"}
    return {"status": 200, "headers": headers, "body": member}
