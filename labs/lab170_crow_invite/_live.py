"""架空の「やまなみ貸別荘」（スマホの鍵で、別荘のドアを開けるアプリ）。手元だけで動き、通信はしない。

- 会社が、スマホに鍵を入れる。鍵を持つ人は、手伝いの人のために、自分のスマホだけで合鍵を作れる（会社に聞かない）。
- 鍵には、「会社 → 花子さん → 手伝いの人」のように、親の鍵からの順番が、全部書いてある。書きかえると、印が合わなくなる。
- 印は、親の鍵の印を使って作る。会社の印を知っているドアは、順にたどって、本物かを確かめられる。
"""
import hmac
import itertools
from dataclasses import dataclass

COMPANY = b"yamanami-demo-only"  # 学習用の、架空の会社の印。本物では、コードに書かない
_numbers = itertools.count(1001)


@dataclass(frozen=True)
class Link:
    """鍵に書いてある 1 行。だれの鍵か"""
    number: int
    name: str
    door: int | None  # None は、全部の別荘
    until: str

    def allows(self, door, now):
        return self.door in (None, door) and now <= self.until


@dataclass(frozen=True)
class Key:
    links: tuple  # 親の鍵から順に。最後が、この鍵
    mark: bytes

    @property
    def number(self):
        return self.links[-1].number


def _sign(mark, link):
    return hmac.digest(mark, repr(link).encode(), "sha256")


def new_key(name, door, until):
    """会社が、鍵を作る"""
    link = Link(next(_numbers), name, door, until)
    return Key((link,), _sign(COMPANY, link))


def spare(key, name, until):
    """鍵を持つ人が、合鍵を作る。スマホの中だけでできる"""
    link = Link(next(_numbers), name, key.links[-1].door, until)
    return Key((*key.links, link), _sign(key.mark, link))


def genuine(key):
    """会社の印から順にたどって、書きかえが無いか確かめる"""
    mark = COMPANY
    for link in key.links:
        mark = _sign(mark, link)
    return hmac.compare_digest(mark, key.mark)
