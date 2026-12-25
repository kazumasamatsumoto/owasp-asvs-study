"""Lab 69: Cookie に書いた名前を、そのまま信じてしまう — ここを修正してください。"""
from _shop import USERS, Store, read_cookie, set_cookie


def remember(store: Store, user: str) -> str:
    """パスワードが合った人に渡す Cookie（次から、パスワードを省くため）。"""
    # ❌ 名前を、そのまま渡す
    return set_cookie(user)


def mypage(store: Store, cookie: str) -> tuple[int, str]:
    """送られてきた Cookie を見て、マイページを返す。"""
    # ❌ ブラウザの側で書き換えられる値を、そのまま信じる
    user = read_cookie(cookie)
    if user not in USERS:
        return 401, "ログインしてください"
    return 200, USERS[user]
