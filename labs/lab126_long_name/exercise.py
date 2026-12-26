"""Lab 126: 長い名前のマンション — ここを修正してください。"""
from _locker import bcrypt_check, bcrypt_hash

PIN_DIGITS = 4


def save(room, pin):
    """入居のとき。暗証番号を、元に戻せない印にして覚える"""
    return bcrypt_hash(room + pin)  # ❌ 名前の後ろに、暗証番号をつなぐ


def opens(room, pin, saved):
    """荷物を受け取るとき。入れた番号が、覚えた印と合うか"""
    return bcrypt_check(room + pin, saved)
