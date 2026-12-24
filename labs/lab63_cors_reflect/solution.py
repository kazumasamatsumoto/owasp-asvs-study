"""Lab 63: 名乗ったサイトをそのまま許可する CORS — 模範解答。"""

MEMBERS = {"sid-hanako": "花子さん　みなと町 1-2-3"}  # ログイン中の会員（Cookie の sid → 会員の情報）
ALLOWED = {"https://shop.example"}  # 読ませてよいサイト（お店の画面）


def cors(origin: str | None) -> dict:
    """「この返事を、どのサイトのページに読ませてよいか」のヘッダを作る。"""
    # ✅ 一覧に、まったく同じ名前があるときだけ書く
    if origin not in ALLOWED:
        return {}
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
