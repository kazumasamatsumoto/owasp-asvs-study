"""Lab 103: ログアウトの後の「戻る」 — ここを修正してください。"""
from _site import page


def trip_page(member):
    headers = {
        "Content-Type": "text/html; charset=utf-8",
    }  # ❌ 控えを残してよいかを、書いていない
    return headers, page(member)
