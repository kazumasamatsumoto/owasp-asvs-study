"""Lab 95: ほかのサービスでログイン — ここを修正してください。"""


def login(shop, who):  # who は、外のサービスから届いた「だれがログインしたか」
    key = (who["service"], who["id"])
    if key not in shop.linked:
        # ❌ 同じメールアドレスの会員がいれば、その人だと思う
        shop.linked[key] = shop.find(who["email"]) or shop.join(who)
    return shop.linked[key]
