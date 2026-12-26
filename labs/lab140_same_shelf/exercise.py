"""Lab 140: 同じ棚の荷物 — ここを修正してください。"""


def track(numbers, parcels):
    """まとめて届いた番号を調べる。同じ番号は、1 回にまとめる"""
    found = {}
    for text in numbers:
        found[int(text)] = parcels.get(text, "見つかりません")  # ❌ 棚を、ねらえる
    return list(found.values())
