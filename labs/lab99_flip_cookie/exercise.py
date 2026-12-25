"""Lab 99: 暗号化しただけの Cookie — ここを修正してください。"""
import secrets

from mini_aes import ctr

KEY = secrets.token_bytes(16)  # お店だけが知っている鍵


def make_cookie(text):  # 会員番号と割引を、暗号にして渡す
    nonce = secrets.token_bytes(12)
    return (nonce + ctr(KEY, nonce, text.encode())).hex()


def read_cookie(cookie):  # 戻ってきた Cookie を、元の文に戻す
    raw = bytes.fromhex(cookie)
    return ctr(KEY, raw[:12], raw[12:]).decode()  # ❌ 途中で変えられたか、確かめていない
