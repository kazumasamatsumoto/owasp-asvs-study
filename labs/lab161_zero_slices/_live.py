"""架空の割り勘アプリ「わけわけ」の、毎晩の精算。手元だけで動き、通信はしない。

- 立て替えた人が、合計の金額と、人数を送る。その日の分は、列に並ぶ。
- 毎晩 0 時に、列の先頭から順に、1 人分を計算して、みんなに請求を送る。
"""
import random

HANAKO = "花子さんの忘年会"
KAGEROU = "カゲロウさんの会"
HANAKO_ORDER = (HANAKO, 48000, 8)
KAGEROU_ORDER = (KAGEROU, 48000, 0)
PER_NIGHT = 600


def orders(night, n=PER_NIGHT, seed=161):
    """1 日分の割り勘（届いた順）。人数は、画面のボタンで選べる 2〜20 人。割り切れる金額にしてある"""
    r = random.Random(seed * 100 + night)
    out = []
    for i in range(1, n + 1):
        people = r.randint(2, 20)
        out.append((f"{night}日目の会{i:03}", people * r.randrange(1000, 8000, 100), people))
    return out
