"""Lab 145: 紙が入っていれば「はい」 — ここを修正してください。"""


def save(member, form):
    """「住所を、同窓生に見せますか？」の答えを、しまう"""
    answer = form.get("show_address")
    member["show"] = bool(answer)  # ❌ 何か書いてあれば、True になる
    return 200, "保存しました"
