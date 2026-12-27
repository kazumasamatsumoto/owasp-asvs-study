"""架空の「みなと駅前ビジョン」の、広告の受け付け。手元だけで動き、通信もしない。

- 広告には、画像と、リンク先がある。画面の QR コードは、リンク先から、画面の機械が作る。
- 審査の係が、画像とリンク先を見て、よければ合格にする。合格した広告だけが、駅前の画面に出る。
- 広告主は、出した後も、自分の広告を直せる（開店の時刻のまちがいなどを、直すため）。
"""
from dataclasses import dataclass, replace as copy


class Refused(Exception):
    """できない"""


@dataclass
class Ad:
    """広告。画像は、短く見せるために、文字で代える"""

    number: int
    owner: str
    picture: str
    link: str
    status: str = "審査待ち"
    approved: str = ""  # 合格にした中身の、写し（直した後のコードで使う）


ADS = {}


def submit(ad):
    ADS[ad.number] = ad
    return ad


def look(number):
    """審査の係の画面に出す、いまの広告。後で広告主が直しても、この写しは変わらない"""
    return copy(ADS[number])
