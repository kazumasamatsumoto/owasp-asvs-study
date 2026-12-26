"""Lab 118: 短すぎる共有リンク — 模範解答。"""
import secrets


def new_link(albums):
    """アルバムの共有リンクの、最後の文字を決める（albums は、もう使われているリンク）"""
    return secrets.token_urlsafe(16)  # ✅ 128 ビットのくじ引き。22 文字になる
