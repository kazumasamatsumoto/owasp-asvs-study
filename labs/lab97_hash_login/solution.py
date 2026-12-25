"""Lab 97: ハッシュがそのまま鍵になる — 模範解答。"""
import hashlib
import os

from _bank import same


def scramble(password, salt=None):  # ✅ 1 人ずつ違う塩を混ぜて、時間のかかる計算をする
    salt = salt or os.urandom(16)
    return salt.hex() + ":" + hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()


def login(saved, password):
    salt = bytes.fromhex(saved.split(":")[0])
    # ✅ 届いた文字は、必ずお店でハッシュにしてから比べる
    return same(scramble(password, salt), saved)
