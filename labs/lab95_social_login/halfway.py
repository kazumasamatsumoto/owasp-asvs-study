"""Lab 95: ほかのサービスでログイン — 惜しい直し方（これでは防げない）。"""


def login(shop, who):  # who は、外のサービスから届いた「だれがログインしたか」
    key = who["id"]  # 番号だけで覚える
    if key not in shop.linked:
        if who["email_verified"] is not True:
            return None
        shop.linked[key] = shop.find(who["email"]) or shop.join(who)
    return shop.linked[key]
