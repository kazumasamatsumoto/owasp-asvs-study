"""Lab 168: ハムスターの、ひまわりの種 — ここを修正してください。"""
from _live import PART


def write_out(text, words, paper):
    """短い言葉を、もとの言葉に戻しながら、紙に書く"""
    for part in PART.findall(text):
        if part in words:
            # ❌ もとの言葉の中にも、短い言葉がある。何字になるかは、見ていない
            write_out(words[part], words, paper)
        else:
            paper.write(part)
