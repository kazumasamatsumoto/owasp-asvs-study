"""Lab 49: パスワード再設定の不備 — 模範解答。"""
from _accounts import find_user, issue_link


def request_reset(db, mailer, params: dict) -> None:
    """「パスワードを忘れた」で届いた JSON を受け取り、リンクを送る。"""
    email = params["email"]
    if not isinstance(email, str):
        raise ValueError("email は文字列で 1 つだけ")
    user = find_user(db, email)
    if user:
        link = issue_link(db, user["user_id"])
        # ✅ 宛先は、DB に登録してあるアドレスだけ
        mailer.send(to=[user["email"]], link=link)
