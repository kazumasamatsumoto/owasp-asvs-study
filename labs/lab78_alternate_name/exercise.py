"""Lab 78: 別の書き方の名前 — ここを修正してください。"""
import unicodedata
from _members import Members


def one_form(name: str) -> str:
    """全角の英数字を、半角にそろえる。"""
    return unicodedata.normalize("NFKC", name)


def register(members: Members, name: str, password: str) -> tuple[int, str]:
    """会員登録。（ステータス, 画面の文）を返す。"""
    # ❌ 届いた字のまま、同じ名前があるか見ている
    if members.has(name):
        return 409, "その名前は使われています"
    members.add(name, password)
    return 200, "登録しました"


def login(members: Members, name: str, password: str) -> tuple[int, str]:
    """ログインして、会員ページを開く。（ステータス, 画面の文）を返す。"""
    if not members.check(name, password):
        return 401, "名前かパスワードが違います"
    # ❌ 確かめたあとで、名前をそろえている
    return 200, members.page(one_form(name))
