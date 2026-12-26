"""Lab 107: わざと起こすロック — 模範解答。"""


def login(site, user, password, device, addr):
    known = site.knows(user, device)  # ✅ 前にログインできた端末か
    key = (user, device if known else "はじめての端末")  # ✅ 分けて数える
    if site.locked(key):
        return 429
    if not site.right(user, password):
        site.count_failure(key)  # 5 回で、30 分ロック
        return 401
    return 200
