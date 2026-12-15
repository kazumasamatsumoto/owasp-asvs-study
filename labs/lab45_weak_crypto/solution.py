"""Lab 45: 弱い暗号の使い方（ECB モード） — 模範解答。"""
import secrets

from mini_aes import gcm_decrypt, gcm_encrypt


def seal(key: bytes, picture: bytes) -> bytes:
    # ✅ 毎回ちがう値（nonce）を混ぜる。同じ中身でも、暗号文は毎回変わる
    nonce = secrets.token_bytes(12)
    return nonce + gcm_encrypt(key, nonce, picture)


def unseal(key: bytes, sealed: bytes) -> bytes:
    # ✅ 1 ビットでも書き換えられていたら、ValueError にして中身を返さない
    return gcm_decrypt(key, sealed[:12], sealed[12:])
