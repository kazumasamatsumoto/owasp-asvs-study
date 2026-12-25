"""Lab 73: ログインの印を、URL に入れてしまう — ここを修正してください。"""
from _shop import Store, cake_page, new_sid, read_query


def login(store: Store, user: str) -> dict[str, str]:
    """ログインできた人を、ケーキのページへ送る返事。"""
    sid = new_sid()
    store.sessions[sid] = user
    # ❌ ログインの印を、URL に付けて渡す
    return {"Location": f"/cake?id=7&sid={sid}"}


def show(store: Store, url: str, cookie: str) -> str:
    """ケーキのページを返す。"""
    # ❌ だれなのかを、URL の印で決める
    sid = read_query(url).get("sid", "")
    return cake_page(store.sessions.get(sid))
