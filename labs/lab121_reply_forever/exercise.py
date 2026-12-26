"""Lab 121: 終わらない自動返信 — ここを修正してください。"""
from email.message import EmailMessage


def auto_reply(shop, mail):
    """届いたメールに、自動で返事をする"""
    reply = EmailMessage()
    reply["From"] = shop.address
    reply["To"] = mail["From"]  # ❌ 相手がだれでも、何通目でも、返事をする
    reply["Subject"] = "【自動返信】ありがとうございます"
    reply.set_content("明日の朝、係からお返事します。")
    shop.send(reply)
