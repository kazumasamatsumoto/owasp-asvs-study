"""Lab 90: お問い合わせフォームの改行 — ここを修正してください。"""
from _shop import SHOP, SUBJECT


def build_mail(email: str, message: str) -> str | None:
    """お客さんの入力から、お店あてのメールを作る。"""
    # ❌ 届いた文字を、そのままヘッダの行につないでいる
    head = f"From: {SHOP}\r\nTo: {SHOP}\r\nSubject: {SUBJECT}\r\n"
    head += f"Reply-To: {email}\r\n"
    return head + "\r\n" + message
