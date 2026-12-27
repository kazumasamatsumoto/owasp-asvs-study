"""架空の「あおぞら倉庫」（クラウドのファイル置き場）と、架空の「すぐ刷る印刷」。手元だけで動き、通信はしない。

- お店は、倉庫に自分の箱を持つ。箱を開けられるのは、持ち主と、箱の「許可の紙」に書いてある相手だけ。
- 印刷屋さんに頼むお店は、箱の許可の紙に、印刷屋さんを書いておく。注文すると、印刷屋さんが箱を開けて、刷って、郵便で送る。
- 印刷屋さんの会員には、番号が付く。番号は秘密ではない（封筒の伝票にも書いてある）。
"""
from dataclasses import dataclass, field

PRINTER = "すぐ刷る印刷"


class Refused(Exception):
    """箱を開けられない"""


@dataclass
class Box:
    """倉庫の箱。notes は、許可の紙。log は、倉庫の記録"""

    name: str
    owner: str
    pages: list
    notes: list = field(default_factory=list)
    log: list = field(default_factory=list)


@dataclass(frozen=True)
class Member:
    """印刷屋さんに、パスワードでログインした会員"""

    name: str
    number: int
    address: str


class Storage(dict):
    """倉庫。箱の名前から、箱を探す"""

    def add(self, box):
        self[box.name] = box
        return box


BOXES = Storage()
