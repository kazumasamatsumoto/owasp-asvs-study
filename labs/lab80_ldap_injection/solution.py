"""Lab 80: LDAP インジェクション — 模範解答。"""
from _directory import Directory

SPECIAL = {"\\": r"\5c", "*": r"\2a", "(": r"\28", ")": r"\29", "\0": r"\00"}


def escape(value: str) -> str:
    """検索の条件で意味を持つ文字を、ただの文字に変える（RFC 4515）。"""
    return "".join(SPECIAL.get(c, c) for c in value)


def is_staff(directory: Directory, uid: str) -> str:
    """受付の画面。その ID の社員がいるかどうかだけを返す。"""
    # ✅ 記号をただの文字に変えてから、つなぐ
    condition = f"(&(uid={escape(uid)})(cn=*))"
    if directory.search(condition):
        return "います"
    return "いません"
