import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab151_unwiped_board/exercise.py',
  start: 4,
  code: `def make_transfers(staff, accounts):
    """給料の振り込みの一覧。1 人分は（名前、口座、金額）"""
    transfers = []
    for person in staff:
        if person["id"] in accounts:
            account = accounts[person["id"]]
        transfers.append((person["name"], account, person["pay"]))  # ❌ 前の人の 口座
    return transfers`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab151_unwiped_board/solution.py',
  start: 4,
  code: `def make_transfers(staff, accounts):
    """給料の振り込みの一覧。1 人分は（名前、口座、金額）"""
    transfers = []
    for person in staff:
        account = None  # ✅ 1 人ごとに、空にする
        if person["id"] in accounts:
            account = accounts[person["id"]]
        transfers.append((person["name"], account, person["pay"]))
    return transfers`,
};
