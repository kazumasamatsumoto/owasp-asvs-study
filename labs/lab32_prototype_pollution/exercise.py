"""Lab 32: プロトタイプ汚染 — ここを修正してください。"""


class Prefs:
    def __init__(self):
        self.theme = "light"
        self.lang = "ja"


class User:
    is_admin = False  # 全員に共通の「ひな形」の値（自分の値を持たない人は、ここを見る）

    def __init__(self, name: str):
        self.name = name
        self.prefs = Prefs()


def merge(target, data: dict) -> None:
    """設定画面から届いた JSON（data）を、target に深く上書きする。"""
    for key, value in data.items():
        # ❌ 届いた名前をそのままたどる。"__class__" なら、全員のひな形（User）にたどり着く
        if isinstance(value, dict):
            merge(getattr(target, key), value)
        else:
            setattr(target, key, value)


def can_open_admin(user: User) -> bool:
    """管理画面を開けるか。"""
    return user.is_admin
