"""Lab 103: ログアウトの後の「戻る」 — 惜しい直し方（これでは控えが残る）。"""
from _site import page


def trip_page(member):
    headers = {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache",
    }
    return headers, page(member)
