"""Lab 143: 金庫の中の紙 — 模範解答。"""
import hashlib
import hmac
import secrets

from _shop import new_link


def mix(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)


def save(password):
    """会員登録：パスワードを、しまう形にする"""
    salt = secrets.token_bytes(16)
    return salt + mix(password, salt)  # ✅ 混ぜた後だけ。元に戻せない


def check(password, saved):
    """ログイン：もう 1 度混ぜて、同じになるか"""
    return hmac.compare_digest(mix(password, saved[:16]), saved[16:])


def forgot(member):
    """「忘れた」を押した人に、送るメール"""
    return f"新しく決めるページ（10 分・1 回だけ）: {new_link(member)}"
