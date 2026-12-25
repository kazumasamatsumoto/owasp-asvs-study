"""Lab 74: 今のパスワードを聞かない、パスワード変更 — 模範解答。"""
from _shop import Store


def change_password(store: Store, sid: str, form: dict[str, str]) -> str:
    """パスワード変更の画面から届いた form を受け取る。"""
    user = store.sessions.get(sid)
    if user is None:
        return "ログインしてください"
    # ✅ 本人しか知らない「今のパスワード」を確かめる
    if not store.is_password(user, form.get("current", "")):
        return "今のパスワードが違います"
    store.set_password(user, form["new"])
    # ✅ ほかの画面のログインを切って、本人に知らせる
    store.logout_others(user, keep=sid)
    store.mail(user, "パスワードが変わりました")
    return "パスワードを変えました"
