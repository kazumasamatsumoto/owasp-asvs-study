"""Lab 29: ReDoS — 模範解答。"""
import re

MAX_LEN = 30  # 表示名の長さの上限

# 表示名: 英数字の単語を、1 文字の空白で区切ったもの（例: "Taro Yamada"）
# ✅ 分け方が 1 通りになる形にする。2 つ目からの単語は、必ず空白で始まる
NAME = re.compile(r"^[a-zA-Z0-9]+( [a-zA-Z0-9]+)*$")


def is_valid_name(name: str) -> bool:
    """表示名として正しければ True。"""
    if len(name) > MAX_LEN:  # ✅ 正規表現の前に、長さで断る
        return False
    return NAME.match(name) is not None
