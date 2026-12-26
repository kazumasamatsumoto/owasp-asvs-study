"""Lab 145: 紙が入っていれば「はい」 — 模範解答。"""

ANSWERS = {"true": True, "false": False}  # ✅ 届いてよい文字と、その意味


def save(member, form):
    """「住所を、同窓生に見せますか？」の答えを、しまう"""
    answer = ANSWERS.get(form.get("show_address"))  # ✅ 書いてある文字を、読む
    if answer is None:
        return 400, "「はい」か「いいえ」で、答えてください"
    member["show"] = answer
    return 200, "保存しました"
