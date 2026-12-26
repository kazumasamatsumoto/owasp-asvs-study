import type { Snippet } from '../../parts/snippet';

export const CLEAN: Snippet = {
  repo: 'labs',
  file: 'lab154_two_spellings/exercise.py',
  start: 5,
  code: `def clean(text):
    """書き方をそろえる：小文字は大文字に、「-」と空白は取る"""
    return text.upper().replace("-", "").replace(" ", "")`,
};

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab154_two_spellings/exercise.py',
  start: 10,
  code: `def charge(text):
    """コードを受け取り、チャージした金額（円）を返す"""
    if text in USED:
        return 0
    USED.add(text)
    code = clean(text)  # ❌
    return add_money(code)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab154_two_spellings/solution.py',
  start: 10,
  code: `def charge(text):
    """コードを受け取り、チャージした金額（円）を返す"""
    code = clean(text)  # ✅
    if code in USED:
        return 0
    USED.add(code)
    return add_money(code)`,
};
