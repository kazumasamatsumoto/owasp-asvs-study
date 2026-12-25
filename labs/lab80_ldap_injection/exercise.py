"""Lab 80: LDAP インジェクション — ここを修正してください。"""
from _directory import Directory


def is_staff(directory: Directory, uid: str) -> str:
    """受付の画面。その ID の社員がいるかどうかだけを返す。"""
    # ❌ 届いた文字を、検索の条件にそのままつなぐ
    condition = f"(&(uid={uid})(cn=*))"
    if directory.search(condition):
        return "います"
    return "いません"
