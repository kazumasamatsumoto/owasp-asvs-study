"""Lab 121: 終わらない自動返信 — 惜しい直し方（件名に「自動返信」とあるときだけ、返事をしない）。"""
from email.message import EmailMessage


def auto_reply(shop, mail):
    """届いたメールに、自動で返事をする"""
    if "自動返信" in mail["Subject"]:
        return
    reply = EmailMessage()
    reply["From"] = shop.address
    reply["To"] = mail["From"]
    reply["Subject"] = "【自動返信】ありがとうございます"
    reply.set_content("明日の朝、係からお返事します。")
    shop.send(reply)
