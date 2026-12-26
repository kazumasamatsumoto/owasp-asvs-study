"""架空の日記アプリ「こもれび日記」。手元のメモリの中だけで動き、通信はしない。

- 会員は 1,800 人。日記は、ふだんは会員のだれでも読める。
- 「ブロックする」を押した人が 430 人。1 人が、1 人ずつブロックした。
"""
import random

MEMBERS = 1800
BLOCKERS = 430
HANAKO, STRANGER = 0, 1
DIARY = "今、駅前のカフェ「みどり」。7 時まで います"


def new_pairs():
    """(ブロックする人, 相手) の組を作る。先頭が、花子さんと、しつこい人"""
    ids = list(range(2, MEMBERS))
    random.Random(148).shuffle(ids)
    n = BLOCKERS - 1
    return [(HANAKO, STRANGER)] + list(zip(ids[:n], ids[n:2 * n]))


def read_diary(can_read, blocks, owner, reader):
    """reader さんが、owner さんの日記を開いた時の画面"""
    if not can_read(blocks, owner=owner, reader=reader):
        return "この日記は 表示できません"
    return DIARY if owner == HANAKO else "今日の日記"
