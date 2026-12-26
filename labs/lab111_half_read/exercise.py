"""Lab 111: 途中までしか読まない確認 — ここを修正してください。"""
import re


def is_staff(mail):
    """会社のメールアドレスか"""
    return bool(re.match(r"[\w.+-]+@staff.yuki-onsen.example", mail))  # ❌ 続きを見ない
