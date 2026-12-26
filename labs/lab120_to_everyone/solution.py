"""Lab 120: 全員の名前が載ったお知らせ — 模範解答。"""
from email.message import EmailMessage

SENDER = "oshirase@kokoro.example"


def send_notice(smtp, members, subject, text):
    """会員全員に、同じお知らせを送る"""
    for member in members:  # ✅ 1 人に 1 通ずつ、別のメールを作る
        msg = EmailMessage()
        msg["From"] = SENDER
        msg["To"] = member  # ✅ 宛先は、その人だけ
        msg["Subject"] = subject
        msg.set_content(text)
        smtp.send_message(msg)
