"""Lab 133: 丸い本棚 — 模範解答。"""
from _comic import NotYet


def read(comic, no):
    """第 no 話を開く。まだ出ていない話は、断る"""
    if not 1 <= no <= comic.published:  # ✅ いい番号だけを通す
        raise NotYet(no)
    return comic.episodes[no - 1]
