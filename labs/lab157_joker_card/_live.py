"""架空のライブの電子チケット売り場「ゆきあかりチケット」。手元のメモリの中のデータベースだけで動き、通信はしない。

- 友だちの分もまとめて買った人は、友だちに「受け取りコード」を送る。友だちは、コードを打って、自分のチケットにする。
- コードは「K7QF-2MXW」のような、英字と数字の 8 文字。33 ** 8 通り（約 1.4 兆）なので、当てずっぽうでは当たらない。
"""
import random
import sqlite3

SEATS = 1500
PRICE = 9_800
_ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ123456789"  # まぎらわしい I と O と 0 は使わない


def make_codes(n=SEATS, seed=157):
    rng = random.Random(seed)
    codes = []
    while len(codes) < n:
        c = "".join(rng.choice(_ABC) for _ in range(8))
        if (c := c[:4] + "-" + c[4:]) not in codes:
            codes.append(c)
    return codes


CODES = make_codes()
HANAKO = 0  # 花子さんのチケットは、1 番目（A列 1番）


def seat(i):
    return f"{chr(65 + i // 60)}列 {i % 60 + 1}番"


def open_shop():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE tickets (id INTEGER PRIMARY KEY, code TEXT UNIQUE, seat TEXT, owner TEXT)")
    db.executemany("INSERT INTO tickets (code, seat) VALUES (?, ?)", [(c, seat(i)) for i, c in enumerate(CODES)])
    return db


# だめなコード。直す前でも、全部断れる（SQL を書いても、? で渡すので動かない）
WRONG = ["", "AAAA-AAAA", "K7QF", "' OR 1=1 --", "' OR '1'='1", CODES[0][:-1], CODES[0] + "A", CODES[0].replace("-", "")]


def grab(claim, text, who="カゲロウ", tries=SEATS + 1):
    """同じ文字を、断られるまで打ち続ける。取れた席の一覧と、データベースを返す"""
    db, got = open_shop(), []
    for _ in range(tries):
        try:
            got.append(claim(db, text, who))
        except ValueError:
            break
    return got, db
