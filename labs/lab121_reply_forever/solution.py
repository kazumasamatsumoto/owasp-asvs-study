"""Lab 121: 終わらない自動返信 — 模範解答。"""
from email.message import EmailMessage


def auto_reply(shop, mail):
    """届いたメールに、自動で返事をする"""
    if mail.get("Auto-Submitted", "no").lower() != "no":  # ✅ 自動のメールには、返事をしない
        return
    if not shop.first_today(mail["From"]):  # ✅ 同じ相手には、1 日 1 通まで
        return
    reply = EmailMessage()
    reply["Auto-Submitted"] = "auto-replied"  # ✅ 「自動返信です」と名乗る
    reply["From"] = shop.address
    reply["To"] = mail["From"]
    reply["Subject"] = "【自動返信】ありがとうございます"
    reply.set_content("明日の朝、係からお返事します。")
    shop.send(reply)
