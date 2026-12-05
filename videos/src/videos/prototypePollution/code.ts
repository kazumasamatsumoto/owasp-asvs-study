import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab32_prototype_pollution/exercise.py',
  start: 10,
  code: `class User:
    is_admin = False  # 全員に共通の「ひな形」の値（自分の値を持たない人は、ここを見る）

    def __init__(self, name: str):
        self.name = name
        self.prefs = Prefs()


def merge(target, data: dict) -> None:
    """設定画面から届いた JSON（data）を、target に深く上書きする。"""
    for key, value in data.items():
        # ❌ 届いた名前をそのままたどる。"__class__" なら、全員のひな形（User）にたどり着く
        if isinstance(value, dict):
            merge(getattr(target, key), value)
        else:
            setattr(target, key, value)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab32_prototype_pollution/solution.py',
  start: 10,
  code: `class User:
    def __init__(self, name: str):
        self.name = name
        self.prefs = Prefs()
        self.is_admin = False  # ✅ ひな形に頼らず、一人ひとりが自分の値を持つ


# ✅ 変えてよい項目だけを、入れ子の形ごと決めておく（None は「値を入れてよい」）
ALLOWED = {"name": None, "prefs": {"theme": None, "lang": None}}


def merge(target, data: dict, allowed: dict = ALLOWED) -> None:
    """設定画面から届いた JSON（data）を、target に深く上書きする。"""
    for key, value in data.items():
        if key not in allowed:  # ✅ 決めた項目以外（"__class__" など）は断る
            raise ValueError(f"変更できない項目: {key}")
        if isinstance(value, dict) and allowed[key] is not None:
            merge(getattr(target, key), value, allowed[key])
        elif not isinstance(value, dict) and allowed[key] is None:
            setattr(target, key, value)
        else:
            raise ValueError(f"形が違う項目: {key}")`,
};
