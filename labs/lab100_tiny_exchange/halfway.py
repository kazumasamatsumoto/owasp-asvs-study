"""Lab 100: 1 円ずつの両替 — 惜しい直し方（これでは防げない）。"""
from decimal import ROUND_HALF_UP, Decimal
from _wallet import RATE


def to_cents(yen):  # 誤差の出ない Decimal で計算する
    return int((Decimal(yen) * 100 / RATE).quantize(Decimal(1), ROUND_HALF_UP))


def to_yen(cents):
    return int((Decimal(cents) * RATE / 100).quantize(Decimal(1), ROUND_HALF_UP))
