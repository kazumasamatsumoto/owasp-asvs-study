import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab22_mass_assignment/exercise.py',
  start: 9,
  code: `def update_profile(member: dict, form: dict) -> dict:
    """プロフィールの編集画面から届いた項目で、会員の情報を書き換える。"""
    # ❌ 届いた項目を、名前を確かめずに全部そのまま保存している
    for key, value in form.items():
        member[key] = value
    return member`,
};

export const ALLOW: Snippet = {
  repo: 'labs',
  file: 'lab22_mass_assignment/solution.py',
  start: 3,
  code: `# ✅ この画面で書き換えてよい項目だけを、名前で決めておく
EDITABLE = {"name", "email"}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab22_mass_assignment/solution.py',
  start: 12,
  code: `def update_profile(member: dict, form: dict) -> dict:
    """プロフィールの編集画面から届いた項目で、会員の情報を書き換える。"""
    extra = set(form) - EDITABLE
    if extra:
        # ✅ 決めていない項目が混ざっていたら、何も保存せずに断る
        raise ValueError(f"変えられない項目: {', '.join(sorted(extra))}")
    for key in EDITABLE & set(form):
        if not isinstance(form[key], str):
            raise ValueError(f"{key} は文字で送る")
        member[key] = form[key]
    return member`,
};
