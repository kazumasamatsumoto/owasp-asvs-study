"""Lab 107: わざと起こすロック — 惜しい直し方（住所を変えれば、何回でも試せる）。"""


def login(site, user, password, device, addr):
    key = addr  # つないできた IP アドレスごとに数える
    if site.locked(key):
        return 429
    if not site.right(user, password):
        site.count_failure(key)  # 5 回で、30 分ロック
        return 401
    return 200
