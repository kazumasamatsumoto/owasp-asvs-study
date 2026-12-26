"""Lab 103: ログアウトの後の「戻る」 — 模範解答。"""
from _site import page


def trip_page(member):
    headers = {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",  # ✅ 控えを、残さないで
    }
    return headers, page(member)
