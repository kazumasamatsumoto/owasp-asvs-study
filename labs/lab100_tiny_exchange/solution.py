"""Lab 100: 1 円ずつの両替 — 模範解答。"""
from _wallet import RATE


def to_cents(yen):
    return at_least_one(yen * 100 // RATE)  # ✅ 端数は切り捨て（整数だけで計算）


def to_yen(cents):
    return at_least_one(cents * RATE // 100)  # ✅ 戻すときも切り捨て


def at_least_one(amount):
    if amount < 1:  # ✅ 切り捨てて 0 になる両替は、断る
        raise ValueError("少なすぎて、両替できません")
    return amount
