"""架空の健康保険の窓口と、架空の病院。全部、手元のメモリの中だけで動く。

- 人も名前も住所も、くじで作った架空のもの。台帳の人数（120,000 人）と申込書の枚数（3,000 枚）は、この演習で決めた値。
- 申込書は、どれも「番号」の欄が空。窓口は、台帳を名前などで探して、その人の番号（＝薬の記録）を保険証につなぐ。
- 100 枚に 3 枚は、引っ越す前の住所が書いてある。
"""
import random
from collections import defaultdict
from dataclasses import dataclass

PEOPLE, FORMS = 120_000, 3_000
SEI = "サトウ スズキ タカハシ タナカ イトウ ワタナベ ヤマモト ナカムラ コバヤシ カトウ ヨシダ ヤマダ ササキ ヤマグチ マツモト イノウエ キムラ ハヤシ シミズ サイトウ モリ イケダ ハシモト アベ イシカワ ヤマシタ ナカジマ マエダ フジタ オガワ".split()
MEI = {"女": "ヨウコ ケイコ ユミコ ハナコ アケミ クミコ トモコ ナオミ マユミ カオリ ユカリ エミ アイ メグミ ミホ サクラ ユイ アオイ ミサキ リナ".split(),
       "男": "ヒロシ タカシ マコト イサム キヨシ シゲル ミノル オサム ケンジ コウジ ダイスケ ケンタ ユウキ ナオキ タクヤ ショウタ ハルト レン タロウ ツバサ".split()}
MACHI = "さくら町 みなと町 ほしの町 かわべ町 みどり町 あさひ町 ひだまり町 もみじ町".split()
MEDS = ["なし", "血圧の薬", "花粉症の薬", "胃の薬", "ぜんそくの薬"]
ALLERGY = ["なし"] * 19 + ["ペニシリン"]


@dataclass(frozen=True)
class Person:
    number: int
    kana: str
    birth: str
    sex: str
    address: str
    meds: str
    allergy: str


@dataclass(frozen=True)
class Form:
    """番号の欄が空の申込書。owner は答え合わせ用（窓口には見えない）"""
    owner: int
    kana: str
    birth: str
    sex: str
    address: str


class Registry:
    """台帳。渡した項目が全部同じ人を、番号の小さい順に返す"""

    def __init__(self, people):
        self.by_number = {p.number: p for p in people}
        self._index = defaultdict(list)
        for p in people:
            self._index[p.kana].append(p)

    def search(self, kana, **items):
        return [p for p in self._index[kana] if all(getattr(p, k) == v for k, v in items.items())]


def _address(r):
    return f"{r.choice(MACHI)} {r.randint(1, 9)}-{r.randint(1, 30)}-{r.randint(1, 20)}"


def build():
    """台帳と申込書を作る。演習なので毎回同じ"""
    r = random.Random(130)
    people = []
    for n in range(1, PEOPLE + 1):
        sex = r.choice("女男")
        birth = f"{r.randint(1945, 2004)}-{r.randint(1, 12):02d}-{r.randint(1, 28):02d}"
        people.append(Person(n, f"{r.choice(SEI)} {r.choice(MEI[sex])}", birth, sex, _address(r), r.choice(MEDS), r.choice(ALLERGY)))
    # 花子さんと、同じ名前で同じ誕生日の、別の花子さん
    people[20_517] = Person(20_518, "ヤマダ ハナコ", "1985-04-12", "女", "みなと町 3-14-2", "血圧の薬", "なし")
    people[81_203] = Person(81_204, "ヤマダ ハナコ", "1985-04-12", "女", "さくら町 1-8-5", "花粉症の薬", "ペニシリン")
    owners = [people[81_203]] + r.sample([p for p in people if p.number != 81_204], FORMS - 1)
    forms = [Form(p.number, p.kana, p.birth, p.sex, p.address if i == 0 or r.random() >= 0.03 else _address(r)) for i, p in enumerate(owners)]
    return Registry(people), forms


def link_all(app, registry, forms):
    """窓口が、申込書を 1 枚ずつ処理する。(申込書, つながった人 または None) を返す"""
    return [(f, app.find_person(registry, f)) for f in forms]
