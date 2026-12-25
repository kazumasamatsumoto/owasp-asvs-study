"""福引のくじ箱の部品。お店も会員も架空のもの。通信はせず、手元の SQLite の中だけで動く。

くじは 100 本。1 等 1 本、2 等 5 本、残りの 94 本は参加賞。
"""
import random
import sqlite3

PRIZES = ["1等 商品券10,000円"] + ["2等 商品券1,000円"] * 5 + ["参加賞 みかん"] * 94
EMPTY = "くじは終わりました"


def new_box(path: str = ":memory:") -> sqlite3.Connection:
    """くじ箱（tickets）と、引いた人の名簿（drawn）を作る。名簿には、同じ会員を 2 行書けない。"""
    db = connect(path)
    db.execute("CREATE TABLE tickets (no INTEGER PRIMARY KEY, prize TEXT, member TEXT)")
    db.execute("CREATE TABLE drawn (member TEXT PRIMARY KEY)")
    prizes = PRIZES[:]
    random.Random(2027).shuffle(prizes)
    db.executemany("INSERT INTO tickets (prize) VALUES (?)", [(p,) for p in prizes])
    return db


def connect(path: str) -> sqlite3.Connection:
    return sqlite3.connect(path, isolation_level=None, timeout=30)


def take_ticket(db, member: str) -> str:
    """残っているくじを 1 本取って、会員に渡す。"""
    row = db.execute(
        "UPDATE tickets SET member = ? WHERE no = (SELECT min(no) FROM tickets WHERE member IS NULL) RETURNING prize",
        (member,),
    ).fetchall()
    return row[0][0] if row else EMPTY


def left(db) -> int:
    """残っているくじの本数。"""
    return db.execute("SELECT count(*) FROM tickets WHERE member IS NULL").fetchone()[0]
