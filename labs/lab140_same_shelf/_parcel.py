"""架空の「荷物の追跡ページ」。番号をまとめて受け取って、荷物の今を返す。

- 荷物も、人も、番号も、この演習で決めたもの。ネットワークには、1 回もつながない。
- 番号を調べる時間だけは、手元の Python で本当に測る。待つ人の数は、係（処理）が 1 人で、来た順に片付けるとした計算。
"""
import random
import sys
import time

PARCELS = {"402611870053": "かに 5 kg：配達中（18 時ごろ）", "402611870064": "おもち 2 kg：届きました"}
HANAKO = ["402611870053"]
PEOPLE_PER_SECOND = 5  # 年末に、このページを開く人（1 秒あたり）


def ordinary(count):
    """ふつうにばらばらな、22 けたの番号"""
    rnd = random.Random(140)
    return [str(rnd.randrange(10**21, 10**22)) for _ in range(count)]


def same_shelf(count):
    """整数にすると、全部が同じ棚に入る番号（Python の説明書に、棚の決め方の計算が載っている）"""
    return [str(sys.hash_info.modulus * n) for n in range(1, count + 1)]


def measure(target, numbers, times=1):
    """1 通を調べるのにかかった秒数（CPU の時間。times 回測って、いちばん短いもの）"""
    took = []
    for _ in range(times):
        start = time.process_time()
        target.track(numbers, PARCELS)
        took.append(time.process_time() - start)
    return min(took)


def queue(one, letters):
    """1 通に one 秒かかるものが letters 通、同時に届いた時に、その間に来た人が待つ時間（計算）"""
    busy = one * letters
    waits = [busy - n / PEOPLE_PER_SECOND for n in range(int(busy * PEOPLE_PER_SECOND) + 1)]
    return {"letters": letters, "busy": round(busy, 2), "waiting": len([w for w in waits if w >= 1])}
