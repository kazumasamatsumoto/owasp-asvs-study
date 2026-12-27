"""Lab 171: 紙芝居の、抜けた 1 枚 — 模範解答。"""
from _live import Refused, genuine

last = 0  # 最後に受け取った、行の番号


def accept(lines):
    """銀行：届いた行を、1 行ずつ確かめる"""
    global last
    number = last
    for line in lines:
        if not genuine(line):  # 書きかえた行は、断る
            raise Refused("印が、合わない")
        number += 1
        if line.number != number:  # ✅ 番号が、1 つずつ続いているか
            raise Refused(f"{number} 番が、無い")
    if not lines or lines[-1].kind != "おわり":  # ✅ 最後の行が、届いたか
        raise Refused("「おわり」が、無い")
    last = number
    return lines
