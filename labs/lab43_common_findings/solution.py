"""Lab 43: 診断でよく指摘されること — 小さな会員サイト（模範解答）。"""
import secrets
import traceback

ITEMS = {1: "ノート", 2: "ボールペン"}
ERROR_LOG = []  # 中の情報は、ここ（サーバーのログ）にだけ残す

SECURITY_HEADERS = {
    "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
}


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
    headers = {"Content-Type": "text/html; charset=utf-8", **SECURITY_HEADERS}  # ✅ 版は出さず、守りのヘッダを全部に
    try:
        status, body, sid = page(path, params)
    except Exception:
        ERROR_LOG.append(traceback.format_exc())
        status, body, sid = 500, f"エラーが起きました（問い合わせ番号 {len(ERROR_LOG):04d}）", None  # ✅ 番号だけ
    if sid:
        headers["Set-Cookie"] = f"session={sid}; Path=/; Secure; HttpOnly; SameSite=Lax"  # ✅ 3 つの印
    return status, headers, body
