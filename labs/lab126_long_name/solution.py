"""Lab 126: 長い名前のマンション — 模範解答。"""
from _locker import LIMIT, bcrypt_check, bcrypt_hash

PIN_DIGITS = 4


def save(room, pin):
    """入居のとき。暗証番号を、元に戻せない印にして覚える"""
    if len(pin.encode()) > LIMIT:
        raise ValueError("長すぎます")  # ✅ 黙って切らずに、断る
    return bcrypt_hash(pin)  # ✅ 暗証番号だけを入れる


def opens(room, pin, saved):
    """荷物を受け取るとき。入れた番号が、覚えた印と合うか"""
    return len(pin.encode()) <= LIMIT and bcrypt_check(pin, saved)
