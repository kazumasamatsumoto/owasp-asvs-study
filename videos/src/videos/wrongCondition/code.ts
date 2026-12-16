import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab46_wrong_condition/exercise.py',
  start: 4,
  code: `def can_approve(user: dict, req: dict) -> bool:
    # ❌ 「経理か部長で、しかも本人の申請ではない」のつもり
    return user["role"] == "accounting" or "manager" and req["owner"] != user["name"]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab46_wrong_condition/solution.py',
  start: 4,
  code: `APPROVERS = {"accounting", "manager"}  # 承認してよい役職


def can_approve(user: dict, req: dict) -> bool:
    # ✅ 本人の申請は、役職を見る前に断る
    if req["owner"] == user["name"]:
        return False
    # ✅ 役職は、許可リストにあるかどうかで決める
    return user["role"] in APPROVERS`,
};
