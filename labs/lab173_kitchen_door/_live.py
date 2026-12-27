"""架空の「ことり旅行」の、旅の積み立て。手元だけで動き、電話もかけず、通信もしない。

- 会員には、会員番号と、4 けたの暗証番号がある。会員番号は秘密ではない（会報の封筒にも書いてある）。
- 積み立てを見たり、旅行券に替えたりする入り口は 3 つ。アプリ・電話の自動音声・昔のケータイのページ。
- 暗証番号を 5 回続けてまちがえたら止める、が会社の決まり。止まった人は、窓口で本人の確認をして、元に戻す。
"""
from dataclasses import dataclass

LIMIT = 5


class Refused(Exception):
    """中に入れない"""


@dataclass
class Member:
    """会員。misses は、暗証番号を続けてまちがえた回数"""

    number: int
    name: str
    pin: str
    saved: int
    misses: int = 0


MEMBERS = {}


def add(member):
    MEMBERS[member.number] = member
    return member


def to_voucher(member):
    """積み立てを、全部、旅行券に替える（入り口を通った後にできること）"""
    yen, member.saved = member.saved, 0
    return yen


def reopen(member):
    """窓口：本人の確認をして、止まった会員を元に戻す"""
    member.misses = 0
