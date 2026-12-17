"""手元のメモリの中に作る、利用者の DB とメールの受信箱（名前やアドレスはすべて作りもの。メールは外へ出ない）。"""
import hashlib
import secrets
import sqlite3
import time

LIFETIME = 15 * 60  # 再設定のリンクが使える時間（秒）
LINK = "https://shop.example/reset?token="


def _hash(password: str, salt: str) -> str:
    return hashlib.scrypt(password.encode(), salt=salt.encode(), n=2**14, r=8, p=1).hex()


def make_db() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.executescript(
        "CREATE TABLE users (user_id INTEGER PRIMARY KEY, email TEXT UNIQUE COLLATE NOCASE, salt TEXT, password_hash TEXT, mfa_code TEXT);"
        "CREATE TABLE resets (token_hash TEXT PRIMARY KEY, user_id INTEGER, expires REAL);"
    )
    # mfa_code は二段階認証の確認コード（演習なので決め打ち。本物は時刻で変わる）。None は使っていない人
    for user_id, email, password, mfa_code in [
        (1, "hanako@example.com", "hanako-no-himitsu", None),
        (2, "taro@example.com", "taro-no-himitsu", "294817"),
    ]:
        salt = secrets.token_hex(8)
        db.execute("INSERT INTO users VALUES (?, ?, ?, ?, ?)", (user_id, email, salt, _hash(password, salt), mfa_code))
    return db


class Mailer:
    """送ったメールを、宛先ごとの受信箱に入れるだけのメール係。"""

    def __init__(self):
        self.inbox: dict[str, list[str]] = {}

    def send(self, to: list[str], link: str) -> None:
        for address in to:
            self.inbox.setdefault(address, []).append(link)


def find_user(db, email: str):
    return db.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()


def issue_link(db, user_id: int) -> str:
    """1 回だけ使える、再設定のリンクを作る。"""
    token = secrets.token_urlsafe(32)
    db.execute("INSERT INTO resets VALUES (?, ?, ?)", (hashlib.sha256(token.encode()).hexdigest(), user_id, time.time() + LIFETIME))
    return LINK + token


def set_password(db, link: str, new_password: str) -> bool:
    """リンクを開いて、新しいパスワードを決める。"""
    token_hash = hashlib.sha256(link.removeprefix(LINK).encode()).hexdigest()
    row = db.execute("DELETE FROM resets WHERE token_hash = ? RETURNING *", (token_hash,)).fetchone()
    if row is None or row["expires"] < time.time():
        return False
    salt = secrets.token_hex(8)
    db.execute("UPDATE users SET salt = ?, password_hash = ? WHERE user_id = ?", (salt, _hash(new_password, salt), row["user_id"]))
    return True


def login(db, email: str, password: str, code: str | None = None) -> str:
    user = find_user(db, email)
    if user is None or not secrets.compare_digest(_hash(password, user["salt"]), user["password_hash"]):
        return "失敗"
    if user["mfa_code"] and code != user["mfa_code"]:
        return "確認コードが必要"
    return "成功"
