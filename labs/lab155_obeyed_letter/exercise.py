"""Lab 155: 「消して」と書いてある手紙 — ここを修正してください。"""


def show(req):
    """申請 1 件を、承認する人の画面に出す 1 行にする"""
    line = f"{req.yen:,} 円 / {req.to} / {req.note}"
    return line  # ❌
