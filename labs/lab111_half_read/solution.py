"""Lab 111: 途中までしか読まない確認 — 模範解答。"""
import re

DOMAIN = "staff.yuki-onsen.example"


def is_staff(mail):
    """会社のメールアドレスか"""
    name, _, domain = mail.partition("@")
    if not re.fullmatch(r"[A-Za-z0-9._+-]+", name):  # ✅ 全部を見る
        return False
    return domain.lower() == DOMAIN  # ✅ @ の後ろは、まるごと同じか
