"""Lab 62: 二段階認証を飛ばす — 模範解答。"""


def login(shop, session: dict, user: str, password: str) -> dict:
    """1 段階目：パスワード。合っていたら、携帯に番号を送る。"""
    if not shop.check_password(user, password):
        return {"status": 401, "body": "パスワードが違います"}
    # ✅ まだ「番号を待っている人」。ログイン済みにはしない
    session["waiting"] = user
    return {"status": 302, "body": "/code へ"}


def code(shop, session: dict, number: str) -> dict:
    """2 段階目：携帯に届いた 6 桁の番号。"""
    user = session.get("waiting")
    if user is None or not shop.check_code(user, number):
        return {"status": 401, "body": "番号が違います"}
    # ✅ 両方そろったので、ここではじめてログイン済みにする
    del session["waiting"]
    session["user"] = user
    return {"status": 302, "body": "/mypage へ"}


def mypage(shop, session: dict) -> dict:
    """マイページ。ログイン済みの人だけに見せる。"""
    if "user" not in session:
        return {"status": 302, "body": "/login へ"}
    return {"status": 200, "body": shop.users[session["user"]]["page"]}


def orders(shop, session: dict) -> dict:
    """注文履歴。ログイン済みの人だけに見せる。"""
    if "user" not in session:
        return {"status": 302, "body": "/login へ"}
    return {"status": 200, "body": shop.users[session["user"]]["orders"]}
