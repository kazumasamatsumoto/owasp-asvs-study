"""Lab 162: オウムの「返します」 — 模範解答。"""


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
    if booking["name"] != name:
        raise ValueError("ご本人の予約ではありません")
    if booking["state"] != "予約中":  # ✅ 返せるのは、1 回だけ
        raise ValueError("もう取り消しずみです")
    booking["state"] = "取り消し"
    inn.free += 1
