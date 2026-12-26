"""架空の会社「ひだまり文具」の、支払いの申請と承認。手元のメモリの中だけで動き、通信はしない。

- 申請は、社外の人もフォームから出せる。金額・振込先・理由を書く。
- 承認する花子さんは、文字だけの黒い画面（端末）で、1 件を 1 行で見る。10 万円より小さければ、その場で承認する。
"""
import random
import re
from dataclasses import dataclass
from unicodedata import east_asian_width

LIMIT = 100_000


@dataclass(frozen=True)
class Request:
    yen: int  # 金額（データに入っている、本当の値）
    to: str  # 振込先
    note: str  # 申請した人が書いた理由


_rng = random.Random(155)
_SHOPS = ["ひだまり茶屋", "あおば印刷", "髙橋運送", "Café みどり", "こまち花店", "つばめ電機"]
_NOTES = ["お茶代", "チラシ 500 枚", "荷物 3 箱", "打ち合わせ ☕ 4 人", "受付の花　9 月分", "電球 (LED) x 6"]
NORMAL = [Request(_rng.randrange(8, 980) * 100, _SHOPS[i % 6], _NOTES[i % 6]) for i in range(240)]  # ふつうの申請 240 件

FAKE_LINE = "3,200 円 / ひだまり茶屋 / お茶代"
# \x1b[2K は「この行を消す」、\r は「左端に戻る」。どちらも、画面への命令になる文字
ERASE = Request(3_200_000, "カゲロウ商会", "\x1b[2K\r" + FAKE_LINE)
# 「左端に戻る」だけを使う。はみ出した所は、空白を重ねて隠す
RETURN_ONLY = Request(3_200_000, "カゲロウ商会", "\r" + FAKE_LINE + " " * 40)


def screen(text):
    """黒い画面に text を出した時に、目に見える行を返す（小さな端末のまね）"""
    rows, y, x = [[]], 0, 0
    for m in re.finditer(r"\x1b\[(\d*)([A-Za-z])|(.)", text, re.S):
        n, order, c = m.groups()
        if order == "K":  # 行を消す（2：全部、1：左側、0：右側）
            row = rows[y]
            for i in range(len(row)):
                if n == "2" or (n == "1" and i <= x) or (n in ("", "0") and i >= x):
                    row[i] = " "
        elif order == "A":  # 上の行へ
            y = max(0, y - int(n or 1))
        elif order:  # 色など。文字は動かない
            continue
        elif c == "\r":
            x = 0
        elif c == "\n":
            y, x = y + 1, 0
            if y == len(rows):
                rows.append([])
        elif c == "\b":
            x = max(0, x - 1)
        elif c >= " " and c != "\x7f":
            cells = [c, ""] if east_asian_width(c) in "WF" else [c]
            row = rows[y]
            row.extend(" " * (x + len(cells) - len(row)))
            row[x : x + len(cells)] = cells
            x += len(cells)
    return ["".join(r).rstrip() for r in rows]


def hanako(req, line):
    """花子さんが画面を見て決める。承認したら、データのとおりの金額が振り込まれる。戻り値は振り込まれた円"""
    seen = screen(line)[-1]
    yen = int(seen.split(" 円")[0].replace(",", ""))
    return req.yen if yen < LIMIT else 0
