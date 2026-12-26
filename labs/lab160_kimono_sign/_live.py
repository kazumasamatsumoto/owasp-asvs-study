"""架空の結婚式場「ひだまりの丘」の、写真のアルバム。手元だけで動き、通信はしない。

- 式は、1 日に 1 組だけ。撮った写真は、その日のうちに、アルバムにしまう。
- 夫婦と招待客は、式の日付が書かれたカードをかざして、アルバムを開く。
"""
import calendar
import random

HANAKO = "花子さんと太郎さん"
KAGEROU = "カゲロウさんとあかねさん"
HANAKO_DAY = (1, 11)
KAGEROU_DAY = (11, 1)
PHOTOS = 800


def days(year=2026):
    return [(m, d) for m in range(1, 13) for d in range(1, calendar.monthrange(year, m)[1] + 1)]


def weddings(n=120, seed=160, year=2026):
    """1 つの式場の、1 年分の式（日付の順）。seed が 160 の式場には、花子さんとカゲロウさんの式を入れる"""
    fixed = [(HANAKO_DAY, HANAKO), (KAGEROU_DAY, KAGEROU)] if seed == 160 else []
    rest = [x for x in days(year) if x not in dict(fixed)]
    picked = random.Random(seed).sample(rest, n - len(fixed))
    return sorted(fixed + [(day, f"夫婦{seed}-{i:03}") for i, day in enumerate(picked, 1)])


def shoot(couple, n=PHOTOS):
    """式の写真。1 枚ずつに、だれの式かを書いておく"""
    return [f"{couple}の写真{i:03}" for i in range(1, n + 1)]
