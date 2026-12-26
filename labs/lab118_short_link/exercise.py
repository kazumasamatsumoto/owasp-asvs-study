"""Lab 118: 短すぎる共有リンク — ここを修正してください。"""
import secrets


def new_link(albums):
    """アルバムの共有リンクの、最後の文字を決める（albums は、もう使われているリンク）"""
    while True:
        link = f"{secrets.randbelow(100_000):05}"  # ❌ 5 桁の数字。10 万通りしか無い
        if link not in albums:
            return link
