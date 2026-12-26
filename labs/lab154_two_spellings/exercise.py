"""Lab 154: 「はなこ」と「ハナコ」 — ここを修正してください。"""
from _shop import USED, add_money


def clean(text):
    """書き方をそろえる：小文字は大文字に、「-」と空白は取る"""
    return text.upper().replace("-", "").replace(" ", "")


def charge(text):
    """コードを受け取り、チャージした金額（円）を返す"""
    if text in USED:
        return 0
    USED.add(text)
    code = clean(text)  # ❌
    return add_money(code)
