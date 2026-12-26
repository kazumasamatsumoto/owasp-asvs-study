"""Lab 162: オウムの「返します」 — ここを修正してください。"""


def book(inn, name):
    """空きがあれば、1 部屋取って、予約の番号を返す"""
    if inn.free < 1:
        raise ValueError("満室です")
    inn.free -= 1
    inn.bookings.append({"name": name, "state": "予約中"})
    return len(inn.bookings) - 1


def cancel(inn, number, name):
    """予約を取り消して、空きを 1 部屋増やす"""
    booking = inn.bookings[number]
    if booking["name"] != name:  # ❌ 取り消しずみかは、見ていない
        raise ValueError("ご本人の予約ではありません")
    booking["state"] = "取り消し"
    inn.free += 1
