"""架空の図書館の、貸出の記録。全部、手元のメモリの中だけで動く。

- 人も本も電話番号も架空のもの。電話番号は、演習用に「090-0」で始まるものだけを使う。
- 利用者（400 人）と貸出（3,200 件）の数は、この演習で決めた値。
"""
import random

PEOPLE, LOANS = 400, 3200
HANAKO = "09002735814"
SECRET = [("12-03", "がんと言われた日に読む本"), ("12-03", "入院の準備と手続き"),
          ("12-10", "会社を休むときのお金"), ("12-17", "子どもにどう伝えるか")]
BOOKS = ["はじめての家庭菜園", "世界の駅弁", "ねこの気持ち", "10 分の朝ごはん", "星の見つけ方", "江戸の地図を歩く",
         "編み物の教科書", "山の天気", "短い怖い話", "やさしい簿記", "カレーの歴史", "夜の水族館"]


def loans():
    """図書館の中の記録。[(電話番号, 日付, 本)]"""
    rnd = random.Random(125)
    phones = [HANAKO] + [f"0900{n:07d}" for n in rnd.sample(range(10**7), PEOPLE - 1)]
    rows = [(HANAKO, day, book) for day, book in SECRET]
    others = phones[1:] + rnd.choices(phones[1:], k=LOANS - len(rows) - (PEOPLE - 1))
    rows += [(p, f"12-{rnd.randint(1, 28):02d}", rnd.choice(BOOKS)) for p in others]
    return sorted(rows, key=lambda r: (r[1], r[0][::-1]))


def publish(app, rows):
    """研究のために、だれでも見られるページに置く表。[(印, 日付, 本)]。電話番号は載せない"""
    marks = app.mask(sorted({phone for phone, _, _ in rows}))
    return [(marks[phone], day, book) for phone, day, book in rows]


def look_up(table, mark):
    """公開された表から、同じ印の行を探す"""
    return [(day, book) for m, day, book in table if m == mark]
