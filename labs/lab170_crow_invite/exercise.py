"""Lab 170: カラスの、招待状 — ここを修正してください。"""
from _live import genuine

stopped = set()  # 止めた鍵の番号


def stop(number):
    """なくした鍵を、止める"""
    stopped.add(number)


def can_open(key, door, now):
    """ドア：この鍵で、開けてよいか"""
    if not genuine(key):  # 書きかえた鍵は、断る
        return False
    for link in key.links:  # 親の鍵から、順に見る
        if not link.allows(door, now):  # 別荘と、期限
            return False
    return key.number not in stopped  # ❌ 見ているのは、この鍵の番号だけ
