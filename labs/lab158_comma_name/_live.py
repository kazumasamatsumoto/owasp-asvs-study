"""架空の遊園地「ゆきあかりランド」の、QR コードのチケット。手元だけで動き、通信はしない。

- 売り場は、支払いが済むと、名前・券の種類・人数を 1 つの文字にまとめ、署名を付けて、QR コードにする。
- 入口の機械は、署名を確かめて、「大人 2 名」のように画面に出し、その人数を通す。売り場とは、つながっていない。
"""
import random

PRICE = {"大人": 8_600, "子ども": 2_000}
KEY = b"yukiakari-land-demo-key"  # 練習用。本物の鍵は、コードに書かない
KAGEROU = "カゲロウ,大人,500"  # 名前の欄に打つ文字
KAGEROU_QUOTE = 'カゲロウ",大人,500,"'

_FAMILY = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤"]
_FIRST = ["花子", "太郎", "さくら", "陽菜", "蓮", "湊", "結衣", "大和"]


def orders(n=240, seed=158):
    """ふつうの注文。名前には、空白や「・」も入る"""
    rng = random.Random(seed)
    return [(rng.choice(_FAMILY) + rng.choice(["", " ", "・"]) + rng.choice(_FIRST), rng.choice(list(PRICE)), rng.randint(1, 6)) for _ in range(n)]


def go(m, name, kind, count, change=None):
    """売り場で買って、入口に見せる。払った額と、チケットの文字と、入口の返事"""
    text, sign = m.make_ticket(KEY, name, kind, count)
    if change:
        text = change(text)  # 買った後で、QR コードの中身を書き換える
    try:
        shown = m.read_ticket(KEY, text, sign)
    except ValueError as e:
        shown = str(e)
    return PRICE[kind] * count, text, shown
