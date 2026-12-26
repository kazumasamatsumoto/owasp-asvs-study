"""Lab 133: 丸い本棚 — ここを修正してください。"""
from _comic import NotYet


def read(comic, no):
    """第 no 話を開く。まだ出ていない話は、断る"""
    if no > comic.published:  # ❌ 大きすぎる番号だけを断る
        raise NotYet(no)
    return comic.episodes[no - 1]
