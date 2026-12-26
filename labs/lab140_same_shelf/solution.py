"""Lab 140: 同じ棚の荷物 — 模範解答。"""


def track(numbers, parcels):
    """まとめて届いた番号を調べる。同じ番号は、1 回にまとめる"""
    found = {}
    for text in numbers:
        found[text] = parcels.get(text, "見つかりません")  # ✅ 文字のまま
    return list(found.values())
