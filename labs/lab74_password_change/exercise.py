"""Lab 74: 今のパスワードを聞かない、パスワード変更 — ここを修正してください。"""
from _shop import Store


def change_password(store: Store, sid: str, form: dict[str, str]) -> str:
    """パスワード変更の画面から届いた form を受け取る。"""
    user = store.sessions.get(sid)
    if user is None:
        return "ログインしてください"
    # ❌ ログイン中の画面から届いたら、本人だと決めつける
    store.set_password(user, form["new"])
    return "パスワードを変えました"
