"""架空のゲームのお店「ひだまりゲームストア」の、ギフトカードのチャージ。手元のメモリの中だけで動き、通信はしない。

- カードは 1 枚 5,000 円。英字と数字の 12 けたのコードが書いてある（例：HKTM-7RQP-WXNB）。
- 打ちやすいように、小文字で入れても、「-」を入れなくても、受け付ける。
"""
import random

PRICE = 5000
TARO_CARD = "HKTM-7RQP-WXNB"  # 太郎さんが買った、たった 1 枚のカード

_rng = random.Random(154)
_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


def _new_code():
    s = "".join(_rng.choice(_LETTERS) for _ in range(12))
    return f"{s[:4]}-{s[4:8]}-{s[8:]}"


OTHERS = [_new_code() for _ in range(800)]  # ほかのお客さん 800 人のカード（1 人 1 枚）
CARDS = {code.replace("-", "") for code in [TARO_CARD, *OTHERS]}  # 売ったカードの台帳
USED = set()  # 使い終わったコードの一覧（例えの「ノート」）


def add_money(code):
    """台帳にあるコードなら、5,000 円を足す。無ければ 0 円"""
    return PRICE if code in CARDS else 0


def case_ways(code, n):
    """同じコードの、大文字と小文字だけを変えた書き方を、n 通り作る"""
    spots = [i for i, c in enumerate(code) if c.isalpha()]
    return ["".join(c.lower() if i in spots and k >> spots.index(i) & 1 else c for i, c in enumerate(code)) for k in range(n)]


def hyphen_ways(code, n):
    """同じコードの、「-」の場所だけを変えた書き方を、n 通り作る"""
    s = code.replace("-", "")
    return ["".join(c + ("-" if i < len(s) - 1 and k >> i & 1 else "") for i, c in enumerate(s)) for k in range(n)]


def as_people_type(codes):
    """お客さんの、いろいろな打ち方（そのまま・小文字・「-」なし・空白で区切る）"""
    ways = [str, str.lower, lambda c: c.replace("-", ""), lambda c: c.replace("-", " ")]
    return [ways[i % 4](c) for i, c in enumerate(codes)]
