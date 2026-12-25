"""Lab 99: 暗号化しただけの Cookie — 模範解答。"""
import secrets

from mini_aes import gcm_decrypt, gcm_encrypt

KEY = secrets.token_bytes(16)


def make_cookie(text):  # ✅ 暗号文の後ろに、鍵がないと作れない印を付ける
    nonce = secrets.token_bytes(12)
    return (nonce + gcm_encrypt(KEY, nonce, text.encode())).hex()


def read_cookie(cookie):
    raw = bytes.fromhex(cookie)
    return gcm_decrypt(KEY, raw[:12], raw[12:]).decode()  # ✅ 印が合わなければ、中身を返さずエラー
