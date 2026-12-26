import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab120_to_everyone/exercise.py',
  start: 7,
  code: `def send_notice(smtp, members, subject, text):
    """会員全員に、同じお知らせを送る"""
    msg = EmailMessage()
    msg["From"] = SENDER
    msg["To"] = ", ".join(members)  # ❌ 全員のアドレスを、1 通の「宛先」に並べる
    msg["Subject"] = subject
    msg.set_content(text)
    smtp.send_message(msg)`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab120_to_everyone/halfway.py',
  start: 9,
  code: `    msg = EmailMessage()
    msg["From"] = SENDER
    msg["Bcc"] = ", ".join(members)
    msg["Subject"] = subject
    msg.set_content(text)
    smtp.sendmail(SENDER, members, msg.as_bytes())`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab120_to_everyone/solution.py',
  start: 7,
  code: `def send_notice(smtp, members, subject, text):
    """会員全員に、同じお知らせを送る"""
    for member in members:  # ✅ 1 人に 1 通ずつ、別のメールを作る
        msg = EmailMessage()
        msg["From"] = SENDER
        msg["To"] = member  # ✅ 宛先は、その人だけ
        msg["Subject"] = subject
        msg.set_content(text)
        smtp.send_message(msg)`,
};
