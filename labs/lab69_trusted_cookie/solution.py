"""Lab 69: Cookie に書いた名前を、そのまま信じてしまう — 模範解答。"""
import secrets

from _shop import USERS, Store, read_cookie, set_cookie


def remember(store: Store, user: str) -> str:
    """パスワードが合った人に渡す Cookie（次から、パスワードを省くため）。"""
    token = secrets.token_urlsafe(32)  # ✅ 当てられない番号
    store.tokens[token] = user  # ✅ だれの番号かは、お店の台帳に書く
    return set_cookie(token)


def mypage(store: Store, cookie: str) -> tuple[int, str]:
    """送られてきた Cookie を見て、マイページを返す。"""
    # ✅ 名前は、Cookie ではなく台帳から読む
    user = store.tokens.get(read_cookie(cookie))
    if user not in USERS:
        return 401, "ログインしてください"
    return 200, USERS[user]
