import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab53_session_expiration/exercise.py',
  start: 5,
  code: `def logout(store: Store, sid: str) -> dict:
    """ログアウト。ブラウザに返すヘッダを作る。"""
    # ❌ ブラウザの Cookie を消すだけ（サーバーの控えは残る）
    return {"Set-Cookie": "sid=; Max-Age=0"}


def current_user(store: Store, sid: str, now: float) -> str | None:
    """Cookie の sid から、ログイン中の人を返す（いなければ None）。"""
    # ❌ 控えがあれば、いつまでも通す
    s = store.sessions.get(sid)
    return s["user"] if s else None`,
};

export const FIX_OUT: Snippet = {
  repo: 'labs',
  file: 'lab53_session_expiration/solution.py',
  start: 8,
  code: `def logout(store: Store, sid: str) -> dict:
    """ログアウト。ブラウザに返すヘッダを作る。"""
    # ✅ サーバーの控えも消す（同じ sid は二度と通らない）
    store.sessions.pop(sid, None)
    return {"Set-Cookie": "sid=; Max-Age=0"}`,
};

export const FIX_CHECK: Snippet = {
  repo: 'labs',
  file: 'lab53_session_expiration/solution.py',
  start: 4,
  code: `IDLE = 30 * 60  # 何もしない時間の上限（30 分）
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
    return s["user"]`,
};
