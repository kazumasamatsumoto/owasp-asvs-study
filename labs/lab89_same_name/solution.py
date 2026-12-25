"""Lab 89: 社内の部品と同じ名前 — 模範解答。"""
from _shelf import newest

OURS = {"maruyama-price"}  # 社内で作った部品の名前


def choose(name: str, company: dict, public: dict) -> dict | None:
    """名前を受け取って、どの部品を入れるかを決める。"""
    # ✅ 名前ごとに、取りに行く棚を 1 つに決める。無くても、ほかの棚は見ない
    shelf = company if name in OURS else public
    return newest(shelf.get(name, []))
