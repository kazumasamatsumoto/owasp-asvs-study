import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab144_obedient_waiter/exercise.py',
  start: 4,
  code: `def tap(shop, do, table):
    """席のタブレットから届いた「する事」を、動かす"""
    job = getattr(shop, do, None)  # ❌ 届いた名前の仕事を、何でも探してくる
    if not callable(job):
        return 404, "そのボタンは、ありません"
    return 200, job(table)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab144_obedient_waiter/solution.py',
  start: 4,
  code: `FOR_GUESTS = {  # ✅ お客さんが頼めることの、表
    "water": Shop.water,
    "call": Shop.call,
    "total": Shop.total,
}


def tap(shop, do, table):
    """席のタブレットから届いた「する事」を、動かす"""
    job = FOR_GUESTS.get(do)  # ✅ 表に無ければ、店の中を探しに行かない
    if job is None:
        return 404, "そのボタンは、ありません"
    return 200, job(shop, table)`,
};
