"""Lab 32: プロトタイプ汚染 — 模範解答。"""


class Prefs:
    def __init__(self):
        self.theme = "light"
        self.lang = "ja"


class User:
    def __init__(self, name: str):
        self.name = name
        self.prefs = Prefs()
        self.is_admin = False  # ✅ ひな形に頼らず、一人ひとりが自分の値を持つ


# ✅ 変えてよい項目だけを、入れ子の形ごと決めておく（None は「値を入れてよい」）
ALLOWED = {"name": None, "prefs": {"theme": None, "lang": None}}


def merge(target, data: dict, allowed: dict = ALLOWED) -> None:
    """設定画面から届いた JSON（data）を、target に深く上書きする。"""
    for key, value in data.items():
        if key not in allowed:  # ✅ 決めた項目以外（"__class__" など）は断る
            raise ValueError(f"変更できない項目: {key}")
        if isinstance(value, dict) and allowed[key] is not None:
            merge(getattr(target, key), value, allowed[key])
        elif not isinstance(value, dict) and allowed[key] is None:
            setattr(target, key, value)
        else:
            raise ValueError(f"形が違う項目: {key}")


def can_open_admin(user: User) -> bool:
    """管理画面を開けるか。"""
    return user.is_admin
