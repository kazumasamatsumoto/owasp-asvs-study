"""Lab 23: 予測できる乱数 — ここを修正してください。"""
import random

VALID_SECONDS = 15 * 60


def issue_reset_token(store: dict, email: str, now: int) -> str:
    """パスワードを忘れた人に送る、リセット用のトークンを作って覚えておく。now は受け付けた時刻（秒）。"""
    # ❌ 受け付けた時刻を種にした random で作っている。時刻が分かれば、同じトークンを作れる
    rng = random.Random(now)
    token = "".join(rng.choice("0123456789abcdef") for _ in range(16))
    store[token] = (email, now + VALID_SECONDS)
    return token


def use_reset_token(store: dict, token: str, now: int) -> str | None:
    """トークンが正しく期限内なら、そのメールアドレスを返す（1 回だけ使える）。"""
    email, expires = store.pop(token, (None, 0))
    return email if email and now <= expires else None
