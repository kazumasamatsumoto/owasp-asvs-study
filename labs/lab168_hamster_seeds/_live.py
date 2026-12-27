"""架空の「みなと電報」の、祝電を刷る機械。手元だけで動き、通信はしない（紙は、数えるだけ）。

- 電報は、XML のごく一部だけで書く。`<!ENTITY h "花子さん">` と決めると、本文の `&h;` が「花子さん」になる。
- 短い言葉の中に、前の行で決めた短い言葉を入れてよい。自分自身や、後の行の言葉は、入れられない（終わらなくなるため）。
- 機械のメモリより多く書くと、機械が止まる（Down）。止まった電報は、列の先頭に残る。
"""
import re
from types import SimpleNamespace

MEMORY = 64 * 1024 * 1024  # 機械のメモリ（この Lab で決めた値）
MAX_INPUT = 2_000  # 受け付ける電報の、もとの文の長さ
ENTITY = re.compile(r'<!ENTITY (\w+) "([^"<]+)">')
BODY = re.compile(r"<d>([^<]*)</d>")
PART = re.compile(r"&\w+;|[^&]+")


class Refused(Exception):
    """この電報だけを、断る"""


class Down(Exception):
    """メモリが足りず、機械ごと止まった"""


class Paper:
    """書いた字を数える紙。初めの 10,000 字だけ、中身も覚えておく"""

    def __init__(self, memory=MEMORY):
        self.memory, self.length, self.bytes, self.head = memory, 0, 0, ""

    def __len__(self):
        return self.length

    def write(self, text):
        self.length += len(text)
        self.bytes += len(text.encode())
        if self.bytes > self.memory:
            raise Down("メモリが、足りません")
        if self.length <= 10_000:
            self.head += text


def read(xml):
    """電報を読み、本文と、短い言葉の表を返す"""
    if len(xml) > MAX_INPUT:
        raise Refused("電報が、長すぎます")
    words = {}
    for name, value in ENTITY.findall(xml):
        check(value, words)
        words[f"&{name};"] = value
    body = BODY.search(xml).group(1)
    check(body, words)
    return body, words


def check(text, words):
    if "".join(PART.findall(text)) != text or any(p.startswith("&") and p not in words for p in PART.findall(text)):
        raise Refused("まだ決めていない、短い言葉が、あります")


def new_office(*queue):
    return SimpleNamespace(queue=list(queue), printed=[], refused=[])


def print_all(office, write_out, memory=MEMORY):
    """列の先頭から、1 通ずつ刷る。刷れたか、断ったら、列から外す"""
    while office.queue:
        paper = Paper(memory)
        try:
            write_out(*read(office.queue[0]), paper)
            office.printed.append(paper)
        except Refused as e:
            office.refused.append(str(e))
        office.queue.pop(0)
