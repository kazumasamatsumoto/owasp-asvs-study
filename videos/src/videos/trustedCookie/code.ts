import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab69_trusted_cookie/exercise.py',
  start: 5,
  code: `def remember(store: Store, user: str) -> str:
    """パスワードが合った人に渡す Cookie（次から、パスワードを省くため）。"""
    # ❌ 名前を、そのまま渡す
    return set_cookie(user)


def mypage(store: Store, cookie: str) -> tuple[int, str]:
    """送られてきた Cookie を見て、マイページを返す。"""
    # ❌ ブラウザの側で書き換えられる値を、そのまま信じる
    user = read_cookie(cookie)
    if user not in USERS:
        return 401, "ログインしてください"
    return 200, USERS[user]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab69_trusted_cookie/solution.py',
  start: 7,
  code: `def remember(store: Store, user: str) -> str:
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
    return 200, USERS[user]`,
};
