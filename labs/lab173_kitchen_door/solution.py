"""Lab 173: クマの、台所の戸 — 模範解答。"""
from _live import LIMIT, MEMBERS, Refused


def check_pin(number, pin):
    """暗証番号を見るのは、ここだけ"""
    member = MEMBERS[number]
    if member.misses >= LIMIT:
        raise Refused("止めました。窓口へ、どうぞ")
    if pin != member.pin:
        member.misses += 1  # ✅ どの入り口でも、同じ数に足す
        raise Refused("暗証番号が、ちがいます")
    member.misses = 0
    return member


def app_login(number, pin):
    """アプリ"""
    return check_pin(number, pin)


def phone_login(number, pin):
    """電話の自動音声"""
    return check_pin(number, pin)  # ✅


def keitai_login(number, pin):
    """昔のケータイのページ"""
    return check_pin(number, pin)  # ✅
