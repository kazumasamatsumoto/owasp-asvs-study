"""Lab 20: 模範解答"""
import hashlib
import hmac

ADMIN_USER = "admin"


def make_hash(password: str, salt: bytes) -> str:
    """設定に置く形（salt:hash の 16 進）を作る。"""
    h = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return f"{salt.hex()}:{h.hex()}"


def admin_login(user: str, password: str, env: dict) -> bool:
    # V13.3.1: 秘密はコードに書かず、コードの外の置き場所（ここでは環境変数）から読む
    stored = env.get("ADMIN_PASSWORD_HASH", "")
    if not stored:
        return False  # 設定が無いときに、決まったパスワードで通したりしない
    salt_hex, hash_hex = stored.split(":")
    got = make_hash(password, bytes.fromhex(salt_hex)).split(":")[1]
    return user == ADMIN_USER and hmac.compare_digest(got, hash_hex)
