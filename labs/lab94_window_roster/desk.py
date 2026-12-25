"""ゆきんこ高原スキー場の、予約の仕事をまとめたファイル。スキー場も人も架空のもの。"""
from pathlib import Path
from subprocess import getoutput  # 受付票に、今日の日付を入れるために使う


def reserve(name: str, tickets: int) -> str:
    """窓口の仕事：リフト券の予約を受け付ける。"""
    return f"{getoutput('date +%m/%d')} 受付 {name} 様 リフト券 {tickets} 枚"


def stock(day: str) -> str:
    """窓口の仕事：その日のリフト券の残りを答える。"""
    return f"{day} の リフト券は 残り 42 枚"


def all_bookings() -> str:
    """奥の仕事：お店の人が、予約の一覧を印刷するために使う。窓口では受け付けない。"""
    return Path("bookings.csv").read_text(encoding="utf-8")
