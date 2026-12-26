"""架空の「みなとこどもクリニック」の、声の連絡。手元だけで動き、通信はしない。

- 保護者が声で送ると、AI が文字にして、受付の一覧に載せる。送った人の画面は、いつも「送りました」。
- transcribe は、本物の AI の代役。録音に付けておいた文を返し、1 分 10 円を、予算から引く。
"""
from types import SimpleNamespace

PRICE, BUDGET = 10, 30_000  # 1 分の料金と、1 か月の予算（円）
HANAKO, KAGEROU = "花子さん", "カゲロウさん"
FEVER = "ゆうべから、39 度の熱があります"
FROG = "ケロケロ ケロケロ ケロケロ"


def voice(text, minutes=1):
    return SimpleNamespace(text=text, minutes=minutes)


def new_clinic(patients=(HANAKO,)):
    return SimpleNamespace(patients=set(patients), budget=BUDGET, inbox=[])


def transcribe(clinic, voice):
    """声を、文字にする（有料）"""
    cost = voice.minutes * PRICE
    if clinic.budget < cost:
        raise RuntimeError("今月の予算が、足りません")
    clinic.budget -= cost
    return voice.text
