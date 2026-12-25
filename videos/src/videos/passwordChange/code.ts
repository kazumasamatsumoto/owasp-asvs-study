import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab74_password_change/exercise.py',
  start: 5,
  code: `def change_password(store: Store, sid: str, form: dict[str, str]) -> str:
    """パスワード変更の画面から届いた form を受け取る。"""
    user = store.sessions.get(sid)
    if user is None:
        return "ログインしてください"
    # ❌ ログイン中の画面から届いたら、本人だと決めつける
    store.set_password(user, form["new"])
    return "パスワードを変えました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab74_password_change/solution.py',
  start: 5,
  code: `def change_password(store: Store, sid: str, form: dict[str, str]) -> str:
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
    return "パスワードを変えました"`,
};
