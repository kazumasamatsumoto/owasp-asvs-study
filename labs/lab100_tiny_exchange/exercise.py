"""Lab 100: 1 円ずつの両替 — ここを修正してください。"""
from _wallet import RATE  # 1 ドル = 156 円


def to_cents(yen):  # 円 → ドル（1 セント単位）
    return round(yen * 100 / RATE)  # ❌ 端数は四捨五入


def to_yen(cents):  # ドル → 円（1 円単位）
    return round(cents * RATE / 100)  # ❌ 端数は四捨五入
