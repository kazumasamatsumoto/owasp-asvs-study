"""Lab 49: パスワード再設定の不備 — ここを修正してください。"""
from _accounts import find_user, issue_link


def request_reset(db, mailer, params: dict) -> None:
    """「パスワードを忘れた」で届いた JSON を受け取り、リンクを送る。"""
    emails = params["email"]
    if isinstance(emails, str):
        emails = [emails]
    for email in emails:
        user = find_user(db, email)
        if user:
            link = issue_link(db, user["user_id"])
            # ❌ 届いた宛先の全部に、そのまま送っている
            mailer.send(to=emails, link=link)
