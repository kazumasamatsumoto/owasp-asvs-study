"""架空の「しおかぜ水族館」と、架空の銀行。手元だけで動き、通信はしない。

- 水族館は、昼と夕方の 2 回、振り込みの指示を、1 行ずつ印を付けて、銀行に送る。最後は、いつも「おわり」の行。
- 印は、水族館と銀行だけが知っている合言葉で作る。1 文字でも書きかえると、印が合わなくなる。
- 銀行は、受け付けた振り込みを、次の朝 9 時に送る。それまでは「取り消し」ができる。
- 行は、途中のコンピューターを通る。そこの持ち主は、行を読めて、捨てることもできる。印は作れない。
"""
import hmac
from dataclasses import dataclass

SECRET = b"shiokaze-demo-only"  # 学習用の、架空の合言葉。本物では、コードに書かない


class Refused(Exception):
    """受け付けない。振り込みは全部待って、水族館に電話する"""


@dataclass(frozen=True)
class Line:
    number: int  # 行の番号。1 年を通して、1 つずつ増える
    kind: str  # 「振り込み」「取り消し」「おわり」
    slip: str  # 振り込みの名前
    to: str
    yen: int
    mark: bytes = b""


def _sign(line):
    text = repr((line.number, line.kind, line.slip, line.to, line.yen))
    return hmac.digest(SECRET, text.encode(), "sha256")


def genuine(line):
    """水族館が付けた印と、合っているか"""
    return hmac.compare_digest(_sign(line), line.mark)


class Aquarium:
    """送る側。番号を付けて、印を付ける"""

    def __init__(self):
        self.number = 0

    def send(self, orders):
        """orders は (kind, slip, to, yen) の列。最後に「おわり」の行を足す"""
        lines = []
        for order in [*orders, ("おわり", "", "", 0)]:
            self.number += 1
            line = Line(self.number, *order)
            lines.append(Line(self.number, *order, mark=_sign(line)))
        return lines


class Bank:
    """受け取る側。確かめるのは、accept（exercise.py か solution.py）"""

    def __init__(self, accept):
        self.accept = accept
        self.waiting = {}  # 次の朝 9 時に送る振り込み
        self.hold = False

    def receive(self, lines):
        try:
            lines = self.accept(lines)
        except Refused as why:
            self.hold = True
            return f"受け付けません：{why}"
        self.hold = False
        for line in lines:
            if line.kind == "振り込み":
                self.waiting[line.slip] = (line.to, line.yen)
            elif line.kind == "取り消し":
                self.waiting.pop(line.slip, None)
        return "受け付けました。まちがい 0 件"

    def nine_oclock(self):
        """朝 9 時。待っている振り込みを、全部送る。確かめが済んでいなければ、送らない"""
        if self.hold:
            return []
        now, self.waiting = list(self.waiting.items()), {}
        return now
