import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab89_same_name/exercise.py',
  start: 5,
  code: `def choose(name: str, company: dict, public: dict) -> dict | None:
    """名前を受け取って、どの部品を入れるかを決める。"""
    # ❌ 社内の棚と外の棚を混ぜて、版がいちばん大きいものを選ぶ
    found = company.get(name, []) + public.get(name, [])
    return newest(found)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab89_same_name/solution.py',
  start: 4,
  code: `OURS = {"maruyama-price"}  # 社内で作った部品の名前


def choose(name: str, company: dict, public: dict) -> dict | None:
    """名前を受け取って、どの部品を入れるかを決める。"""
    # ✅ 名前ごとに、取りに行く棚を 1 つに決める。無くても、ほかの棚は見ない
    shelf = company if name in OURS else public
    return newest(shelf.get(name, []))`,
};
