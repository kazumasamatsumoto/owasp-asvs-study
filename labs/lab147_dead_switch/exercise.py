"""Lab 147: 線のないスイッチ — ここを修正してください。"""

# 会員の情報に、しまう項目
SAVES = ("nickname", "news")


def save_settings(member, sent):
    """設定の画面から届いた項目をしまって、画面に出す返事を返す"""
    for name in SAVES:
        if name in sent:
            member[name] = sent[name]
    return "保存しました"  # ❌ しまわなかった項目があっても、こう返す
