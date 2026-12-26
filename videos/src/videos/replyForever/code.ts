import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab121_reply_forever/exercise.py',
  start: 5,
  code: `def auto_reply(shop, mail):
    """届いたメールに、自動で返事をする"""
    reply = EmailMessage()
    reply["From"] = shop.address
    reply["To"] = mail["From"]  # ❌ 相手がだれでも、何通目でも、返事をする
    reply["Subject"] = "【自動返信】ありがとうございます"
    reply.set_content("明日の朝、係からお返事します。")
    shop.send(reply)`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab121_reply_forever/halfway.py',
  start: 5,
  code: `def auto_reply(shop, mail):
    """届いたメールに、自動で返事をする"""
    if "自動返信" in mail["Subject"]:
        return
    reply = EmailMessage()
    reply["From"] = shop.address
    reply["To"] = mail["From"]
    reply["Subject"] = "【自動返信】ありがとうございます"
    reply.set_content("明日の朝、係からお返事します。")
    shop.send(reply)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab121_reply_forever/solution.py',
  start: 5,
  code: `def auto_reply(shop, mail):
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
    shop.send(reply)`,
};
