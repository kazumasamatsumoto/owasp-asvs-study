"""Lab 133: 丸い本棚 — 惜しい直し方。見つかった「0」だけを断る。"""
from _comic import NotYet


def read(comic, no):
    """第 no 話を開く。まだ出ていない話は、断る"""
    if no == 0 or no > comic.published:
        raise NotYet(no)
    return comic.episodes[no - 1]
