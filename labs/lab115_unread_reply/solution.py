"""Lab 115: だれも見ていない返事 — 模範解答。"""
from _bank import Refused, deposit, withdraw


def send(source, target, yen):
    """source の口座から、target の口座へ送る"""
    if withdraw(source, yen) is not True:  # ✅ 「できた」でなければ、ここで止める
        raise Refused("残高が足りません")
    deposit(target, yen)
    return "送りました"
