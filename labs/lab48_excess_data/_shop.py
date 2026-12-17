"""手元のメモリの中に作る、小さなお店の DB（名前や番号はすべて作りもの）。"""
import sqlite3

SCHEMA = """
CREATE TABLE users (user_id INTEGER PRIMARY KEY, nickname TEXT, full_name TEXT, email TEXT, phone TEXT, password_hash TEXT);
CREATE TABLE reviews (review_id INTEGER PRIMARY KEY, item_id INTEGER, user_id INTEGER, stars INTEGER, comment TEXT);
"""
USERS = [
    (1, "ねこ好き", "見本 花子", "hanako@example.com", "090-0000-0001", "scrypt$demo$5f1c0a"),
    (2, "山の人", "見本 太郎", "taro@example.com", "090-0000-0002", "scrypt$demo$b27e94"),
    (3, "コーヒー党", "見本 次郎", "jiro@example.com", "090-0000-0003", "scrypt$demo$0d83f6"),
]
REVIEWS = [
    (1, 42, 1, 5, "とても軽くて使いやすい"),
    (2, 42, 2, 4, "色がきれい"),
    (3, 42, 3, 2, "少し小さかった"),
    (4, 77, 1, 3, "ふつう"),
]


def make_db() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.executescript(SCHEMA)
    db.executemany("INSERT INTO users VALUES (?, ?, ?, ?, ?, ?)", USERS)
    db.executemany("INSERT INTO reviews VALUES (?, ?, ?, ?, ?)", REVIEWS)
    return db


def add_address(db: sqlite3.Connection) -> None:
    """あとから、利用者の表に住所の列が増えた。"""
    db.execute("ALTER TABLE users ADD COLUMN address TEXT DEFAULT '見本県見本市 1-2-3'")
