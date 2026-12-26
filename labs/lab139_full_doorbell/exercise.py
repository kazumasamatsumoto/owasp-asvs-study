"""Lab 139: ピンポン 30 回 — ここを修正してください。"""
from logging.handlers import RotatingFileHandler


def open_book(folder):
    """記録の置き場。いっぱいになったら、いちばん古いファイルを消す"""
    one = RotatingFileHandler(folder / "app.log", maxBytes=50_000, backupCount=4, encoding="utf-8")
    return {"login": one, "change": one, "page": one}  # ❌ 全部、同じ置き場
