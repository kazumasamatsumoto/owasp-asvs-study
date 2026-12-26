"""Lab 123: 5 年後に開く手紙 — 模範解答。"""
import secrets

from mini_aes import gcm_encrypt


def seal(key, day, text):
    """手紙を暗号にして、封筒に入れる"""
    nonce = secrets.token_bytes(12)  # ✅ 1 通ごとに、新しく作る
    return nonce + gcm_encrypt(key, nonce, text.encode())  # nonce は、秘密にしなくてよい
