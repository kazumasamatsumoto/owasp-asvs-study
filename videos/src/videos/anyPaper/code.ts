import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab145_any_paper/exercise.py',
  start: 4,
  code: `def save(member, form):
    """「住所を、同窓生に見せますか？」の答えを、しまう"""
    answer = form.get("show_address")
    member["show"] = bool(answer)  # ❌ 何か書いてあれば、True になる
    return 200, "保存しました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab145_any_paper/solution.py',
  start: 3,
  code: `ANSWERS = {"true": True, "false": False}  # ✅ 届いてよい文字と、その意味


def save(member, form):
    """「住所を、同窓生に見せますか？」の答えを、しまう"""
    answer = ANSWERS.get(form.get("show_address"))  # ✅ 書いてある文字を、読む
    if answer is None:
        return 400, "「はい」か「いいえ」で、答えてください"
    member["show"] = answer
    return 200, "保存しました"`,
};
