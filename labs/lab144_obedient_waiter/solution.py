"""Lab 144: 何でも聞く店員 — 模範解答。"""
from _shop import Shop

FOR_GUESTS = {  # ✅ お客さんが頼めることの、表
    "water": Shop.water,
    "call": Shop.call,
    "total": Shop.total,
}


def tap(shop, do, table):
    """席のタブレットから届いた「する事」を、動かす"""
    job = FOR_GUESTS.get(do)  # ✅ 表に無ければ、店の中を探しに行かない
    if job is None:
        return 404, "そのボタンは、ありません"
    return 200, job(shop, table)
