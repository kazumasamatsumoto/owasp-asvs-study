"""Lab 99: 暗号化しただけの Cookie — 惜しい直し方（これでは防げない）。"""
import secrets

from mini_aes import ctr

KEY = secrets.token_bytes(32)  # 鍵の長さを、2 倍にした


def make_cookie(text):
    nonce = secrets.token_bytes(12)
    return (nonce + ctr(KEY, nonce, text.encode())).hex()


def read_cookie(cookie):
    raw = bytes.fromhex(cookie)
    return ctr(KEY, raw[:12], raw[12:]).decode()
