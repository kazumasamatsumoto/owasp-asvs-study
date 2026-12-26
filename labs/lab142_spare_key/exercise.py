"""Lab 142: 金庫の合鍵 — ここを修正してください。"""
from _club import RANK


def invite(club, me, address, role):
    """仲間を、町内会のアプリに招待する"""
    mine = club.role_of(me)
    if RANK[mine] < RANK["helper"]:
        return 403, "招待できるのは、係・会計・代表だけです"
    club.join(address, role, invited_by=me)  # ❌ どの役を渡すのかを、見ていない
    return 200, "招待しました"
