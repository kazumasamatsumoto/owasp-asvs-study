"""Lab 95: ほかのサービスでログイン — 模範解答。"""


def login(shop, who):  # who は、外のサービスから届いた「だれがログインしたか」
    key = (who["service"], who["id"])  # ✅ サービスの名前と、番号の組で覚える
    if key not in shop.linked:
        # ✅ 持ち主だと確かめていないメールアドレスは、信じない
        if who["email_verified"] is not True:
            return None
        shop.linked[key] = shop.find(who["email"]) or shop.join(who)
    return shop.linked[key]
