"""Lab 37: ソースコード診断 — 小さなショップ（模範解答）。"""
import hmac
import os
import sqlite3
import subprocess

TABLE = "orders"  # 決まった表の名前（利用者の入力ではない）
ADMIN_PASSWORD = os.environ.get("SHOP_ADMIN_PASSWORD", "")  # ✅ 環境変数から読む


def setup() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE users (name TEXT, email TEXT)")
    db.executemany("INSERT INTO users VALUES (?, ?)", [("alice", "alice@example.com"), ("bob", "bob@example.com")])
    db.execute("CREATE TABLE orders (id INTEGER, owner TEXT, item TEXT)")
    db.executemany("INSERT INTO orders VALUES (?, ?, ?)", [(1, "alice", "本"), (2, "bob", "指輪")])
    return db


def find_user(db, name: str) -> list:
    return db.execute("SELECT name, email FROM users WHERE name = ?", (name,)).fetchall()  # ✅ プレースホルダ


def count_orders(db) -> int:
    return db.execute(f"SELECT COUNT(*) FROM {TABLE}").fetchone()[0]  # nosast: TABLE は定数（人が確かめた）


def label(text: str) -> str:
    """出荷ラベルの文字を、外のコマンド（echo）で作る。"""
    return subprocess.run(["echo", text], capture_output=True, text=True).stdout  # ✅ シェルを通さない


def is_admin(password: str) -> bool:
    return bool(ADMIN_PASSWORD) and hmac.compare_digest(password, ADMIN_PASSWORD)


def get_order(db, user: str, order_id: int):
    row = db.execute("SELECT owner, item FROM orders WHERE id = ? AND owner = ?", (order_id, user)).fetchone()
    return row[1] if row else None  # ✅ 自分の注文だけ
