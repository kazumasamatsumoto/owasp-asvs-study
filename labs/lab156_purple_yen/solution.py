"""Lab 156: 「むらさき円」 — 模範解答。"""


def pay(balance, text):
    """打たれた金額を払い、残りの残高を返す"""
    yen = int(text)  # ✅ 円は整数だけ
    if not 1 <= yen <= balance:  # ✅ よい時だけ通す
        raise ValueError("払えません")
    return balance - yen
