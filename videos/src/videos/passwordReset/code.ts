import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab49_password_reset/exercise.py',
  start: 5,
  code: `def request_reset(db, mailer, params: dict) -> None:
    """「パスワードを忘れた」で届いた JSON を受け取り、リンクを送る。"""
    emails = params["email"]
    if isinstance(emails, str):
        emails = [emails]
    for email in emails:
        user = find_user(db, email)
        if user:
            link = issue_link(db, user["user_id"])
            # ❌ 届いた宛先の全部に、そのまま送っている
            mailer.send(to=emails, link=link)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab49_password_reset/solution.py',
  start: 5,
  code: `def request_reset(db, mailer, params: dict) -> None:
    """「パスワードを忘れた」で届いた JSON を受け取り、リンクを送る。"""
    email = params["email"]
    if not isinstance(email, str):
        raise ValueError("email は文字列で 1 つだけ")
    user = find_user(db, email)
    if user:
        link = issue_link(db, user["user_id"])
        # ✅ 宛先は、DB に登録してあるアドレスだけ
        mailer.send(to=[user["email"]], link=link)`,
};
