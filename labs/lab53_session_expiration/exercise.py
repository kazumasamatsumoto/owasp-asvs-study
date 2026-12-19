"""Lab 53: セッションの期限切れが不十分 — ここを修正してください。"""
from _site import Store


def logout(store: Store, sid: str) -> dict:
    """ログアウト。ブラウザに返すヘッダを作る。"""
    # ❌ ブラウザの Cookie を消すだけ（サーバーの控えは残る）
    return {"Set-Cookie": "sid=; Max-Age=0"}


def current_user(store: Store, sid: str, now: float) -> str | None:
    """Cookie の sid から、ログイン中の人を返す（いなければ None）。"""
    # ❌ 控えがあれば、いつまでも通す
    s = store.sessions.get(sid)
    return s["user"] if s else None
