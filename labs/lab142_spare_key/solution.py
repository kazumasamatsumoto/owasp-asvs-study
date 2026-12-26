"""Lab 142: 金庫の合鍵 — 模範解答。"""
from _club import RANK


def invite(club, me, address, role):
    """仲間を、町内会のアプリに招待する"""
    mine = club.role_of(me)
    if RANK[mine] < RANK["helper"]:
        return 403, "招待できるのは、係・会計・代表だけです"
    if RANK.get(role, 99) > RANK[mine]:  # ✅ 渡せるのは、自分の役まで
        return 403, "自分より上の役は、渡せません"
    club.join(address, role, invited_by=me)
    return 200, "招待しました"
