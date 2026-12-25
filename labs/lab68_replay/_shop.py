"""決済の会社の署名と、お店の帳簿（鍵も名前も金額も架空のもの）。"""
import hashlib
import hmac
import sqlite3
from urllib.parse import urlencode

KEY = b"lab68-demo-key"


def sign(fields: dict) -> str:
    """sig を除いた全部の項目から、署名を作る。"""
    body = urlencode(sorted((k, v) for k, v in fields.items() if k != "sig"))
    return hmac.new(KEY, body.encode(), hashlib.sha256).hexdigest()


def pay_url(**fields: str) -> str:
    """支払いが終わったお客さんを、お店へ戻す URL（決済の会社が作る）。"""
    return "https://cake.example/charged?" + urlencode({**fields, "sig": sign(fields)})


def open_db() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE wallet (user TEXT PRIMARY KEY, yen INTEGER)")
    db.execute("CREATE TABLE used (pay TEXT PRIMARY KEY)")  # 同じ番号は 2 回入らない
    db.execute("INSERT INTO wallet VALUES ('hanako', 0)")
    db.commit()
    return db


def add(db: sqlite3.Connection, user: str, yen: int) -> None:
    db.execute("UPDATE wallet SET yen = yen + ? WHERE user = ?", (yen, user))


def balance(db: sqlite3.Connection, user: str) -> int:
    return db.execute("SELECT yen FROM wallet WHERE user = ?", (user,)).fetchone()[0]
