"""Lab 115: だれも見ていない返事 — ここを修正してください。"""
from _bank import deposit, withdraw


def send(source, target, yen):
    """source の口座から、target の口座へ送る"""
    withdraw(source, yen)  # ❌ 「できません」の返事を、見ていない
    deposit(target, yen)
    return "送りました"
