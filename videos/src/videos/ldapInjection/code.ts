import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab80_ldap_injection/exercise.py',
  start: 5,
  code: `def is_staff(directory: Directory, uid: str) -> str:
    """受付の画面。その ID の社員がいるかどうかだけを返す。"""
    # ❌ 届いた文字を、検索の条件にそのままつなぐ
    condition = f"(&(uid={uid})(cn=*))"
    if directory.search(condition):
        return "います"
    return "いません"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab80_ldap_injection/solution.py',
  start: 4,
  code: `SPECIAL = {"\\\\": r"\\5c", "*": r"\\2a", "(": r"\\28", ")": r"\\29", "\\0": r"\\00"}


def escape(value: str) -> str:
    """検索の条件で意味を持つ文字を、ただの文字に変える（RFC 4515）。"""
    return "".join(SPECIAL.get(c, c) for c in value)


def is_staff(directory: Directory, uid: str) -> str:
    """受付の画面。その ID の社員がいるかどうかだけを返す。"""
    # ✅ 記号をただの文字に変えてから、つなぐ
    condition = f"(&(uid={escape(uid)})(cn=*))"
    if directory.search(condition):
        return "います"
    return "いません"`,
};
