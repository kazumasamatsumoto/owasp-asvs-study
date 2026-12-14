"""Lab 43: 診断でよく指摘されること — 小さな会員サイト（ここを修正してください）。"""
import secrets

ITEMS = {1: "ノート", 2: "ボールペン"}


def page(path: str, params: dict) -> tuple:
    """ページごとの処理。(状態コード, 本文, Cookie) を返す。"""
    if path == "/":
        return 200, "<h1>トップ</h1>", None
    if path == "/login":
        return 200, "<h1>ようこそ</h1>", secrets.token_hex(8)  # ログインできたら、新しいセッション番号
    if path == "/mypage":
        return 200, "<h1>マイページ</h1>", None
    if path == "/item":
        return 200, ITEMS[int(params["id"])], None
    return 404, "ありません", None


def handle(path: str, params: dict) -> tuple:
    """すべての応答が通る、共通の後処理。(状態コード, ヘッダ, 本文) を返す。"""
    headers = {"Content-Type": "text/html; charset=utf-8", "Server": "Kaiin/2.4.1 Python/3.8.10"}  # ❌ 版を出す
    try:
        status, body, sid = page(path, params)
    except Exception as e:
        status, body, sid = 500, f"Traceback: {type(e).__name__}: {e} (page, Python 3.8.10)", None  # ❌ 中の情報
    if sid:
        headers["Set-Cookie"] = f"session={sid}; Path=/"  # ❌ Secure・HttpOnly・SameSite がない
    return status, headers, body  # ❌ 守りのヘッダを 1 つも付けない
