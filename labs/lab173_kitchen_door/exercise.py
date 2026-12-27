"""Lab 173: クマの、台所の戸 — ここを修正してください。"""
from _live import LIMIT, MEMBERS, Refused


def app_login(number, pin):
    """アプリ"""
    member = MEMBERS[number]
    if member.misses >= LIMIT:
        raise Refused("止めました。窓口へ、どうぞ")
    if pin != member.pin:
        member.misses += 1
        raise Refused("暗証番号が、ちがいます")
    member.misses = 0
    return member


def phone_login(number, pin):
    """電話の自動音声"""
    member = MEMBERS[number]
    if pin != member.pin:
        raise Refused("暗証番号が、ちがいます")  # ❌ 何回目かを、数えていない
    return member


def keitai_login(number, pin):
    """昔のケータイのページ"""
    member = MEMBERS[number]
    if pin != member.pin:
        raise Refused("暗証番号が、ちがいます")  # ❌ ここも、数えていない
    return member
