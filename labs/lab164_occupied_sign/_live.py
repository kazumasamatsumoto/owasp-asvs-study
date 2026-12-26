"""架空の「みなと市」の公式サイト。手元だけで動き、通信はしない。

- ページは 40。それぞれに、直せる人（editors）が決まっている。
- カゲロウさんは、釣り場だよりを書く、市民の記者。直せるのは、その 1 ページだけ。
"""
from types import SimpleNamespace

HANAKO, TARO, KAGEROU = "花子さん", "太郎さん", "カゲロウさん"
SHELTER, FISHING = 7, 40
OLD = "避難所は、川べりの体育館です"
NEW = "避難所は、高台の小学校です"


def new_site():
    pages = {n: {"text": f"お知らせ {n}", "editors": {HANAKO, TARO}, "editing": None} for n in range(1, 41)}
    pages[SHELTER]["text"] = OLD
    pages[FISHING] = {"text": "釣り場だより", "editors": {KAGEROU}, "editing": None}
    return SimpleNamespace(pages=pages)
