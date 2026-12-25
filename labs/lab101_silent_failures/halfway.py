"""Lab 101: 鳴らない警報 — 惜しい直し方（これでは気づけない）。"""


def login(shop, name, password):
    ok = shop.password_ok(name, password)
    shop.write("成功" if ok else "失敗", name)
    return ok


def alarm(rows):
    names = [r["name"] for r in rows if r["what"] == "失敗"]
    return any(names.count(n) >= 5 for n in names)  # 同じ人が 5 回失敗したら
