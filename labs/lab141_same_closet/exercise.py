"""Lab 141: 同じ押し入れ — ここを修正してください。"""
import re


def acceptable(password, name):
    """新しいパスワードを受け付けるか"""
    kinds = ["[A-Z]", "[a-z]", "[0-9]", "[^A-Za-z0-9]"]  # 大文字・小文字・数字・記号
    return len(password) >= 8 and all(re.search(k, password) for k in kinds)  # ❌ 形だけ
