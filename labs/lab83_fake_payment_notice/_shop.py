"""おせちのお店と決済会社の部品。どちらも架空のもの。通信はせず、手元のメモリの中だけで動く。"""
import hashlib
import hmac
import json
import sqlite3

# お店と決済会社だけが知っている鍵（練習用。本物は環境変数などに置く）
KEY = b"lab83-only-shop-and-payment-company"


def new_shop() -> sqlite3.Connection:
    """注文を 2 つ受けたお店。どちらも、まだ支払われていない。"""
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE orders (no INTEGER PRIMARY KEY, member TEXT, item TEXT, yen INTEGER, state TEXT)")
    db.execute("INSERT INTO orders VALUES (101, 'hanako', '年越しそば', 1200, '支払い待ち')")
    db.execute("INSERT INTO orders VALUES (102, 'taro', 'おせち 三段重', 30000, '支払い待ち')")
    return db


def price(db, no: int) -> int:
    return db.execute("SELECT yen FROM orders WHERE no = ?", (no,)).fetchone()[0]


def ship(db, no: int) -> str:
    """支払い済みにして、発送する。"""
    db.execute("UPDATE orders SET state = '発送しました' WHERE no = ?", (no,))
    return "発送しました"


def state(db, no: int) -> str:
    return db.execute("SELECT state FROM orders WHERE no = ?", (no,)).fetchone()[0]


class PaymentCompany:
    """決済会社。お金を受け取ったときだけ、署名つきの知らせを作る。"""

    def __init__(self):
        self.received = 0

    def pay(self, no: int, yen: int) -> tuple[str, str]:
        self.received += yen
        body = json.dumps({"order": no, "yen": yen, "status": "paid"})
        return body, hmac.new(KEY, body.encode(), hashlib.sha256).hexdigest()
