"""Lab 141: 同じ押し入れ — 模範解答。"""
import re

COMMON = {"winter", "fuyu", "spring", "haru", "summer", "natsu", "autumn", "aki",
          "password", "welcome", "qwerty", "yukidoke", "kyuyo"}  # 本物は 3,000 語以上


def acceptable(password, name):
    """新しいパスワードを受け付けるか"""
    core = re.sub("[^a-z]", "", password.lower())  # 数字と記号をはがす
    return 15 <= len(password) <= 128 and core not in COMMON | {name}  # ✅ 長さと中身
