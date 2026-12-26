"""Lab 156: 「むらさき円」 — ここを修正してください。"""


def pay(balance, text):
    """打たれた金額を払い、残りの残高を返す"""
    yen = float(text)
    if yen <= 0 or yen > balance:  # ❌
        raise ValueError("払えません")
    return balance - yen
