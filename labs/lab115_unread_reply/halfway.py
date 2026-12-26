"""Lab 115: だれも見ていない返事 — 惜しい直し方（返事を文字にして、if で見た）。"""
from _bank import Refused, deposit, withdraw


def take(source, yen):
    return "OK" if withdraw(source, yen) else "残高が足りません"


def send(source, target, yen):
    """source の口座から、target の口座へ送る"""
    if take(source, yen):  # 返事を、見るようにした
        deposit(target, yen)
        return "送りました"
    raise Refused("残高が足りません")
