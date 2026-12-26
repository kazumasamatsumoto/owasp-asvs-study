"""Lab 139: ピンポン 30 回 — 模範解答。"""
from logging.handlers import RotatingFileHandler, TimedRotatingFileHandler


def open_book(folder):
    """記録の置き場。大事な記録は、別の置き場に、日数で残す"""
    vital = TimedRotatingFileHandler(folder / "vital.log", when="midnight", backupCount=400, encoding="utf-8")
    pages = RotatingFileHandler(folder / "app.log", maxBytes=50_000, backupCount=4, encoding="utf-8")
    return {"login": vital, "change": vital, "page": pages}  # ✅ 分ける
