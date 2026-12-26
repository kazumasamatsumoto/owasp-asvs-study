"""Lab 123: 5 年後に開く手紙 — 惜しい直し方（nonce を、書いた日の日付から作る）。"""
from mini_aes import gcm_encrypt


def seal(key, day, text):
    """手紙を暗号にして、封筒に入れる"""
    nonce = day.encode().ljust(12)
    return nonce + gcm_encrypt(key, nonce, text.encode())
