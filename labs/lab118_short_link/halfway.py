"""Lab 118: 短すぎる共有リンク — 惜しい直し方（8 桁に増やした）。"""
import secrets


def new_link(albums):
    """アルバムの共有リンクの、最後の文字を決める（albums は、もう使われているリンク）"""
    while True:
        link = f"{secrets.randbelow(100_000_000):08}"
        if link not in albums:
            return link
