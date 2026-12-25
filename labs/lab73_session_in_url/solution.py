"""Lab 73: ログインの印を、URL に入れてしまう — 模範解答。"""
from _shop import Store, cake_page, new_sid, read_cookie


def login(store: Store, user: str) -> dict[str, str]:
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
    return cake_page(store.sessions.get(sid))
