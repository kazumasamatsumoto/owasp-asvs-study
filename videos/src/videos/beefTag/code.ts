import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab163_sprout_tag/exercise.py',
  start: 4,
  code: `def book(site, form, name):
    """旅行の番号と、料金の番号を受け取って、予約する"""
    tour = site.tours.get(form["tour"])
    price = site.prices.get(form["price"])
    if tour is None or price is None:  # ❌ 組み合わせは、見ていない
        raise ValueError("その番号は、ありません")
    if tour["left"] < 1:
        raise ValueError("満室です")
    tour["left"] -= 1
    site.bookings.append({"name": name, "tour": tour["title"], "yen": price["yen"]})
    return price["yen"]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab163_sprout_tag/solution.py',
  start: 4,
  code: `def book(site, form, name):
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
    return price["yen"]`,
};
