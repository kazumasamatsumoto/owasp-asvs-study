"""Lab 151: ふき忘れた黒板 — ここを修正してください。"""


def make_transfers(staff, accounts):
    """給料の振り込みの一覧。1 人分は（名前、口座、金額）"""
    transfers = []
    for person in staff:
        if person["id"] in accounts:
            account = accounts[person["id"]]
        transfers.append((person["name"], account, person["pay"]))  # ❌ 前の人の 口座
    return transfers
