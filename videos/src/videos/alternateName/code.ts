import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab78_alternate_name/exercise.py',
  start: 11,
  code: `def register(members: Members, name: str, password: str) -> tuple[int, str]:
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
    return 200, members.page(one_form(name))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab78_alternate_name/solution.py',
  start: 12,
  code: `def register(members: Members, name: str, password: str) -> tuple[int, str]:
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
    return 200, members.page(name)`,
};
