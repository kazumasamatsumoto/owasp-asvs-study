"""Lab 90: お問い合わせフォームの改行 — 模範解答。"""
import re
from email.message import EmailMessage

from _shop import SHOP, SUBJECT

ONE_ADDRESS = re.compile(r"[^\s@,:;<>]+@[^\s@,:;<>]+")


def build_mail(email: str, message: str) -> str | None:
    """お客さんの入力から、お店あてのメールを作る。"""
    # ✅ アドレス 1 つの形でなければ、送らない（改行もここで断る）
    if not ONE_ADDRESS.fullmatch(email):
        return None
    # ✅ ヘッダは文字をつながず、メールの部品に入れる
    mail = EmailMessage()
    mail["From"], mail["To"], mail["Subject"] = SHOP, SHOP, SUBJECT
    mail["Reply-To"] = email
    mail.set_content(message)
    return mail.as_string()
