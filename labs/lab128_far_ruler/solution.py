"""Lab 128: 遠くの目盛り — 模範解答。"""
import re


def read_number(text):
    """画面の「受付番号」の欄を、番号として読む"""
    digits = text.strip().removesuffix(".0")
    if not re.fullmatch(r"[0-9]{1,17}", digits):
        raise ValueError("受付番号は、数字で入れてください")
    return int(digits)  # ✅ 小数を通さずに、そのまま読む
