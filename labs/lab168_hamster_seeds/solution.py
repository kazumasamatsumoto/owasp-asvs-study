"""Lab 168: ハムスターの、ひまわりの種 — 模範解答。"""
from _live import PART, Refused

MAX_PAPER = 2_000  # 紙に書いてよい、字の数


def write_out(text, words, paper):
    """短い言葉を、もとの言葉に戻しながら、紙に書く"""
    for part in PART.findall(text):
        if part in words:
            write_out(words[part], words, paper)
        # ✅ 書く前に、書いた後の長さを確かめる
        elif len(paper) + len(part) > MAX_PAPER:
            raise Refused("できあがりが、長すぎます")
        else:
            paper.write(part)
