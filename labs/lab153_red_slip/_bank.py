"""架空の銀行「みどり銀行」の、全自動の貸金庫。手元のメモリの中だけで動き、通信はしない。

- 貸金庫の箱は 900 個。1 個ごとに、開けてよいカードの番号が 1 つ、台帳に登録してある。
- なくしたと届けがあったカードは、LOST に入れてある。
"""
import random

HANAKO_BOX = 218
BAKERY_CARD = "PAN-0042"  # パン屋さんのポイントカード。貸金庫のカードではない


class Refused(Exception):
    """この人は、だめ（例えの「赤い札」）"""


_rng = random.Random(153)
LEDGER = {box: f"MB-{_rng.randrange(10**8):08d}" for box in range(1, 900 + 1)}
LOST = {LEDGER[box] for box in _rng.sample(range(1, 900 + 1), 12)}
LOG = []


def check(box, card):
    """だめなときは、例外を投げる。問題が無ければ、何もしない"""
    if card in LOST:
        raise Refused("なくしたと届けがあったカード")
    if LEDGER[box] != card:
        raise Refused("この箱のカードではない")


def write_log(box, card):
    LOG.append((box, card))


def door(may_open, box, card):
    """扉の機械。may_open が True を返したときだけ開く。例外が届いたら、開けない"""
    try:
        return may_open(box, card) is True
    except Exception:
        return False
