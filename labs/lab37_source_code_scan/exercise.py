"""Lab 37: ソースコード診断 — 小さなショップ（ここを修正してください）。"""
import sqlite3
import subprocess

TABLE = "orders"  # 決まった表の名前（利用者の入力ではない）
ADMIN_PASSWORD = "shop-admin-2024"  # ❌ パスワードをコードに書く


def setup() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE users (name TEXT, email TEXT)")
    db.executemany("INSERT INTO users VALUES (?, ?)", [("alice", "alice@example.com"), ("bob", "bob@example.com")])
    db.execute("CREATE TABLE orders (id INTEGER, owner TEXT, item TEXT)")
    db.executemany("INSERT INTO orders VALUES (?, ?, ?)", [(1, "alice", "本"), (2, "bob", "指輪")])
    return db


def find_user(db, name: str) -> list:
    return db.execute(f"SELECT name, email FROM users WHERE name = '{name}'").fetchall()  # ❌ 入力を SQL に入れる


def count_orders(db) -> int:
    return db.execute(f"SELECT COUNT(*) FROM {TABLE}").fetchone()[0]


def label(text: str) -> str:
    """出荷ラベルの文字を、外のコマンド（echo）で作る。"""
    return subprocess.run(f"echo {text}", shell=True, capture_output=True, text=True).stdout  # ❌ 入力をシェルに渡す


def is_admin(password: str) -> bool:
    return password == ADMIN_PASSWORD


def get_order(db, user: str, order_id: int):
    row = db.execute("SELECT owner, item FROM orders WHERE id = ?", (order_id,)).fetchone()
    return row[1] if row else None  # ❌ 持ち主かどうかを確かめない
