"""Lab 29: ReDoS — ここを修正してください。"""
import re

# 表示名: 英数字の単語を、1 文字の空白で区切ったもの（例: "Taro Yamada"）
# ❌ 「単語 + 空白があってもなくても」をくり返す。同じ文字列の分け方が何通りもある
NAME = re.compile(r"^([a-zA-Z0-9]+ ?)*$")


def is_valid_name(name: str) -> bool:
    """表示名として正しければ True。"""
    return NAME.match(name) is not None
