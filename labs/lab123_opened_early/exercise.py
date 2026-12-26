"""Lab 123: 5 年後に開く手紙 — ここを修正してください。"""
from mini_aes import gcm_encrypt

NONCE = bytes(12)  # ❌ どの手紙にも、同じ nonce を使う


def seal(key, day, text):
    """手紙を暗号にして、封筒に入れる"""
    return NONCE + gcm_encrypt(key, NONCE, text.encode())
