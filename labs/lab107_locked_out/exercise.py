"""Lab 107: わざと起こすロック — ここを修正してください。"""


def login(site, user, password, device, addr):
    key = user  # ❌ だれが間違えても、その会員の失敗になる
    if site.locked(key):
        return 429
    if not site.right(user, password):
        site.count_failure(key)  # 5 回で、30 分ロック
        return 401
    return 200
