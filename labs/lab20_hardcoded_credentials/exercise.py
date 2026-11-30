"""Lab 20: パスワードをコードに書く — ここを修正してください。"""
import hashlib
import hmac

ADMIN_USER = "admin"
# ❌ 管理者のパスワードを、コードに直接書いている（コードを読める人は、誰でも入れる）
ADMIN_PASSWORD = "Shop-Admin-2024"


def make_hash(password: str, salt: bytes) -> str:
    """設定に置く形（salt:hash の 16 進）を作る。"""
    h = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return f"{salt.hex()}:{h.hex()}"


def admin_login(user: str, password: str, env: dict) -> bool:
    return user == ADMIN_USER and hmac.compare_digest(password.encode(), ADMIN_PASSWORD.encode())
