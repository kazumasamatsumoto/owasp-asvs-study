"""Lab 120: 全員の名前が載ったお知らせ — ここを修正してください。"""
from email.message import EmailMessage

SENDER = "oshirase@kokoro.example"


def send_notice(smtp, members, subject, text):
    """会員全員に、同じお知らせを送る"""
    msg = EmailMessage()
    msg["From"] = SENDER
    msg["To"] = ", ".join(members)  # ❌ 全員のアドレスを、1 通の「宛先」に並べる
    msg["Subject"] = subject
    msg.set_content(text)
    smtp.send_message(msg)
