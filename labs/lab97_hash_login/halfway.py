"""Lab 97: ハッシュがそのまま鍵になる — 惜しい直し方（これでは防げない）。"""
import hashlib
import os

from _bank import same


def scramble(password, salt=None):  # 1 人ずつ違う塩を混ぜて、時間のかかる計算をする
    salt = salt or os.urandom(16)
    return salt.hex() + ":" + hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()


def login(saved, password):
    if same(password, saved):  # 昔のアプリのために、残しておく
        return True
    salt = bytes.fromhex(saved.split(":")[0])
    return same(scramble(password, salt), saved)
