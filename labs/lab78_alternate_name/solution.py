"""Lab 78: 別の書き方の名前 — 模範解答。"""
import re
import unicodedata
from _members import Members


def one_form(name: str) -> str:
    """全角の英数字を半角に、大文字を小文字にそろえる。"""
    return unicodedata.normalize("NFKC", name).lower()


def register(members: Members, name: str, password: str) -> tuple[int, str]:
    """会員登録。（ステータス, 画面の文）を返す。"""
    name = one_form(name)  # ✅ 最初に、そろえる
    if not re.fullmatch(r"[a-z0-9_]{3,20}", name):  # ✅ 使える字を決める
        return 400, "名前は半角の英数字で書いてください"
    if members.has(name):
        return 409, "その名前は使われています"
    members.add(name, password)
    return 200, "登録しました"


def login(members: Members, name: str, password: str) -> tuple[int, str]:
    """ログインして、会員ページを開く。（ステータス, 画面の文）を返す。"""
    name = one_form(name)  # ✅ 最初にそろえて、あとはこれだけを使う
    if not members.check(name, password):
        return 401, "名前かパスワードが違います"
    return 200, members.page(name)
