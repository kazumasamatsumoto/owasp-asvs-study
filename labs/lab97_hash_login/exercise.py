"""Lab 97: ハッシュがそのまま鍵になる — ここを修正してください。"""
import hashlib

from _bank import same


def scramble(password):  # 名簿には、元に戻せない形（ハッシュ）で残す
    return hashlib.sha256(password.encode()).hexdigest()


def login(saved, password):  # saved は、名簿に残したハッシュ
    if same(password, saved):  # ❌ 昔のアプリは、ハッシュにしてから送ってくる
        return True
    return same(scramble(password), saved)
