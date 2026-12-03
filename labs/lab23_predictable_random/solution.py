"""Lab 23: 予測できる乱数 — 模範解答。"""
import secrets

VALID_SECONDS = 15 * 60


def issue_reset_token(store: dict, email: str, now: int) -> str:
    """パスワードを忘れた人に送る、リセット用のトークンを作って覚えておく。now は受け付けた時刻（秒）。"""
    # ✅ 推測できない乱数（secrets）で、32 バイト（256 ビット）のトークンを作る
    token = secrets.token_urlsafe(32)
    store[token] = (email, now + VALID_SECONDS)
    return token


def use_reset_token(store: dict, token: str, now: int) -> str | None:
    """トークンが正しく期限内なら、そのメールアドレスを返す（1 回だけ使える）。"""
    email, expires = store.pop(token, (None, 0))
    return email if email and now <= expires else None
