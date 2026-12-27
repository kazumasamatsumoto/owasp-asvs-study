"""Lab 171: 紙芝居の、抜けた 1 枚 — ここを修正してください。"""
from _live import Refused, genuine

received = set()  # もう受け取った、行の番号


def accept(lines):
    """銀行：届いた行を、1 行ずつ確かめる"""
    seen = set(received)
    for line in lines:
        if not genuine(line):  # 書きかえた行は、断る
            raise Refused("印が、合わない")
        if line.number in seen:  # 同じ行は、2 回受け取らない
            raise Refused("同じ行が、2 回")
        seen.add(line.number)
    received.update(seen)
    return lines  # ❌ 届かなかった行は、だれも見ていない
