"""Lab 45: 弱い暗号の使い方（ECB モード） — ここを修正してください。"""
from mini_aes import ecb_decrypt, ecb_encrypt


def seal(key: bytes, picture: bytes) -> bytes:
    # ❌ 16 バイトずつ、同じ鍵で別々に暗号化する。同じ中身は、いつも同じ暗号文になる
    return ecb_encrypt(key, picture)


def unseal(key: bytes, sealed: bytes) -> bytes:
    # ❌ 途中で書き換えられていても、気づかずに元に戻す
    return ecb_decrypt(key, sealed)
