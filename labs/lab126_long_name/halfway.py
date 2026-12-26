"""Lab 126: 長い名前のマンション — 惜しい直し方。暗証番号を 12 桁に増やしただけ。"""
from _locker import bcrypt_check, bcrypt_hash

PIN_DIGITS = 12


def save(room, pin):
    """入居のとき。暗証番号を、元に戻せない印にして覚える"""
    return bcrypt_hash(room + pin)


def opens(room, pin, saved):
    """荷物を受け取るとき。入れた番号が、覚えた印と合うか"""
    return bcrypt_check(room + pin, saved)
