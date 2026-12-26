"""Lab 147: 線のないスイッチ — 模範解答。"""

# 会員の情報に、しまう項目
SAVES = ("nickname", "news", "two_step")  # ✅ 足した


def save_settings(member, sent):
    """設定の画面から届いた項目をしまって、画面に出す返事を返す"""
    if set(sent) - set(SAVES):  # ✅ しまえない項目が、1 つでもあれば
        return "保存できませんでした"
    member.update(sent)
    return "保存しました"  # ✅ 全部しまった時だけ、こう返す
