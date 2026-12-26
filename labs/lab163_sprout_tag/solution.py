"""Lab 163: もやしの値札 — 模範解答。"""


def book(site, form, name):
    """旅行の番号と、料金の番号を受け取って、予約する"""
    tour = site.tours.get(form["tour"])
    price = site.prices.get(form["price"])
    if tour is None or price is None:
        raise ValueError("その番号は、ありません")
    if price["tour"] != form["tour"]:  # ✅ その旅行の料金か
        raise ValueError("その旅行の料金では、ありません")
    if tour["left"] < 1:
        raise ValueError("満室です")
    tour["left"] -= 1
    site.bookings.append({"name": name, "tour": tour["title"], "yen": price["yen"]})
    return price["yen"]
