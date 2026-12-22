"""Lab 58: 共有キャッシュに残るマイページ — 模範解答。"""

MEMBERS = {  # ログイン中の会員（Cookie の sid → 会員）
    "sid-hanako": {"name": "花子", "address": "みなと町 1-2-3"},
    "sid-taro": {"name": "太郎", "address": "やま町 4-5-6"},
}


def app(path: str, sid: str | None) -> dict:
    """お店のアプリ。前に共有キャッシュが置いてある。"""
    if path == "/":
        return reply(200, "お店のトップページ", {"Cache-Control": "public, max-age=60"})
    if path == "/mypage":
        me = MEMBERS.get(sid)
        if me is None:
            return reply(401, "ログインしてください", {"Cache-Control": "no-store"})
        # ✅ 人によって違う返事には、「どこにも置かないで」と書く
        no_store = {"Cache-Control": "private, no-store"}
        return reply(200, f"{me['name']}さんのお届け先：{me['address']}", no_store)
    return reply(404, "ありません", {})


def reply(status: int, body: str, headers: dict) -> dict:
    return {"status": status, "body": body, "headers": headers}
