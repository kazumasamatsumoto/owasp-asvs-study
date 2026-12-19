"""Lab 53: セッションの期限切れが不十分 — 模範解答。"""
from _site import Store

IDLE = 30 * 60  # 何もしない時間の上限（30 分）
ABSOLUTE = 8 * 60 * 60  # ログインからの上限（8 時間）


def logout(store: Store, sid: str) -> dict:
    """ログアウト。ブラウザに返すヘッダを作る。"""
    # ✅ サーバーの控えも消す（同じ sid は二度と通らない）
    store.sessions.pop(sid, None)
    return {"Set-Cookie": "sid=; Max-Age=0"}


def current_user(store: Store, sid: str, now: float) -> str | None:
    """Cookie の sid から、ログイン中の人を返す（いなければ None）。"""
    s = store.sessions.get(sid)
    # ✅ 30 分なにもしていない・ログインから 8 時間たったら、控えを消して通さない
    if s is None or now - s["last_seen"] > IDLE or now - s["created"] > ABSOLUTE:
        store.sessions.pop(sid, None)
        return None
    s["last_seen"] = now
    return s["user"]
