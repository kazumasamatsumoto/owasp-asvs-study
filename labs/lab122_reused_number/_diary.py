"""架空の日記アプリ。データベースはメモリの中だけにあり、外には何も送らない。

- 人も日記も架空のもの。会員の数（52 人）と、日記の数（31 日分）は、この演習で決めた値。
- 番号の付け方は、本物の SQLite のまま（プログラムでは番号を決めていない）。
"""
import secrets
import sqlite3

REST = """
CREATE TABLE diary (member_id INTEGER, day TEXT, text TEXT);
CREATE TABLE logins (token TEXT, member_id INTEGER);
"""
HANAKO = {1: "日記を始めた。だれにも言えないことを書く。", 24: "ひとりでケーキを食べた。少し泣いた。", 31: "会社を辞めると決めた。まだ、だれにも言っていない。"}


def open_app(members_table):
    db = sqlite3.connect(":memory:")
    db.executescript(members_table + ";" + REST)
    return db


def join(db, name):
    """会員登録。会員番号は、データベースが決める"""
    return db.execute("INSERT INTO members (name) VALUES (?)", (name,)).lastrowid


def login(db, member_id):
    """スマホに置く、ログインの印を渡す（印には、会員番号だけが結び付いている）"""
    token = secrets.token_hex(16)
    db.execute("INSERT INTO logins VALUES (?, ?)", (token, member_id))
    return token


def my_page(db, token):
    """ログインの印から会員を探して、その番号の日記を出す。会員がいなければ None"""
    who = db.execute("SELECT m.id, m.name FROM logins l JOIN members m ON m.id = l.member_id WHERE l.token = ?", (token,)).fetchone()
    if who is None:
        return None
    diary = db.execute("SELECT day, text FROM diary WHERE member_id = ? ORDER BY day", (who[0],)).fetchall()
    return {"number": who[0], "name": who[1], "diary": diary}


def write(db, member_id, day, text):
    db.execute("INSERT INTO diary VALUES (?, ?, ?)", (member_id, day, text))


def december(app):
    """会員が 51 人いるアプリに、12 月 1 日、花子さんが入る。12 月 31 日まで、毎日書く"""
    db = open_app(app.MEMBERS)
    for n in range(51):
        write(db, join(db, f"会員{n + 1}"), "2026-12-01", "きょうの日記")
    hanako = join(db, "花子")
    for day in range(1, 32):
        write(db, hanako, f"2026-12-{day:02}", HANAKO.get(day, "きょうの日記"))
    db.commit()
    return db, hanako, login(db, hanako)
