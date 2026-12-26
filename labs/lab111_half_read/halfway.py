"""Lab 111: 途中までしか読まない確認 — 惜しい直し方（最後まで読むが、点が「何でも 1 文字」のまま）。"""
import re


def is_staff(mail):
    """会社のメールアドレスか"""
    return bool(re.match(r"[\w.+-]+@staff.yuki-onsen.example$", mail))  # 最後に $ を足した
