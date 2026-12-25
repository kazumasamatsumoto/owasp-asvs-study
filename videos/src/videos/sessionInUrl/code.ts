import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab73_session_in_url/exercise.py',
  start: 5,
  code: `def login(store: Store, user: str) -> dict[str, str]:
    """ログインできた人を、ケーキのページへ送る返事。"""
    sid = new_sid()
    store.sessions[sid] = user
    # ❌ ログインの印を、URL に付けて渡す
    return {"Location": f"/cake?id=7&sid={sid}"}


def show(store: Store, url: str, cookie: str) -> str:
    """ケーキのページを返す。"""
    # ❌ だれなのかを、URL の印で決める
    sid = read_query(url).get("sid", "")
    return cake_page(store.sessions.get(sid))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab73_session_in_url/solution.py',
  start: 5,
  code: `def login(store: Store, user: str) -> dict[str, str]:
    """ログインできた人を、ケーキのページへ送る返事。"""
    sid = new_sid()
    store.sessions[sid] = user
    # ✅ ログインの印は Cookie で渡す。URL は、ケーキの場所だけ
    keep = f"sid={sid}; Path=/; HttpOnly; Secure; SameSite=Lax"
    return {"Location": "/cake?id=7", "Set-Cookie": keep}


def show(store: Store, url: str, cookie: str) -> str:
    """ケーキのページを返す。"""
    # ✅ だれなのかを、Cookie の印で決める（URL の印は見ない）
    sid = read_cookie(cookie).get("sid", "")
    return cake_page(store.sessions.get(sid))`,
};
