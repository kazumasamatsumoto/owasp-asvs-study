"""Lab 139: ピンポン 30 回 — 惜しい直し方。置き場を 10 倍に広げる。"""
from logging.handlers import RotatingFileHandler


def open_book(folder):
    """記録の置き場。ファイルを、5 つから 50 に増やす"""
    one = RotatingFileHandler(folder / "app.log", maxBytes=50_000, backupCount=49, encoding="utf-8")
    return {"login": one, "change": one, "page": one}
