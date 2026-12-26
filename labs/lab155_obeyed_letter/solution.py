"""Lab 155: 「消して」と書いてある手紙 — 模範解答。"""
from unicodedata import category


def plain(text):
    """画面への命令になる文字（Cc）を、見える文字に直す"""
    return "".join(repr(c)[1:-1] if category(c) == "Cc" else c for c in text)


def show(req):
    """申請 1 件を、承認する人の画面に出す 1 行にする"""
    line = f"{req.yen:,} 円 / {req.to} / {req.note}"
    return plain(line)  # ✅
