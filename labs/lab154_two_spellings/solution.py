"""Lab 154: 「はなこ」と「ハナコ」 — 模範解答。"""
from _shop import USED, add_money


def clean(text):
    """書き方をそろえる：小文字は大文字に、「-」と空白は取る"""
    return text.upper().replace("-", "").replace(" ", "")


def charge(text):
    """コードを受け取り、チャージした金額（円）を返す"""
    code = clean(text)  # ✅
    if code in USED:
        return 0
    USED.add(code)
    return add_money(code)
