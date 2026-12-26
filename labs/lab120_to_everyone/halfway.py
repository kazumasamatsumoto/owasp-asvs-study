"""Lab 120: 全員の名前が載ったお知らせ — 惜しい直し方（Bcc の行に書いて、そのまま送る）。"""
from email.message import EmailMessage

SENDER = "oshirase@kokoro.example"


def send_notice(smtp, members, subject, text):
    """会員全員に、同じお知らせを送る"""
    msg = EmailMessage()
    msg["From"] = SENDER
    msg["Bcc"] = ", ".join(members)
    msg["Subject"] = subject
    msg.set_content(text)
    smtp.sendmail(SENDER, members, msg.as_bytes())
