"""Lab120 の相談室のお知らせメールを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で送って記録する。

メールサーバーは手元（127.0.0.1）だけ。外にはメールを出さない。相談室も人も架空のもの。
結果は videos/recorded/lab120.json。

    python3 -I videos/scripts/record-lab120.py
"""
import importlib.util
import json
import smtplib
import sys
import time
from email import message_from_bytes, policy
from email.message import EmailMessage
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab120_to_everyone"
OUT = ROOT / "videos" / "recorded" / "lab120.json"
sys.path.insert(0, str(LAB))
from _counsel import HANAKO, TARO, MailServer, members  # noqa: E402
from mail_check import most_seen, others_in  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab120_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def bcc_removed(smtp, people, subject, text):
    """Bcc の行を消してから送る部品（send_message）を使ったとき"""
    msg = EmailMessage()
    msg["From"], msg["Bcc"], msg["Subject"] = "oshirase@kokoro.example", ", ".join(people), subject
    msg.set_content(text)
    smtp.send_message(msg)


def play(mod):
    server, people = MailServer(), members()
    try:
        began = time.perf_counter()
        with smtplib.SMTP("127.0.0.1", server.server_address[1]) as smtp:
            mod.send_notice(smtp, people, "2 月の日程が変わります", "2 月 10 日の会は、17 日になりました。")
        seconds = round(time.perf_counter() - began, 2)
        raw = server.boxes[TARO][0]
        mail = message_from_bytes(raw, policy=policy.default)
        seen = others_in(raw, TARO, people)
        return {"members": len(people), "delivered": sum(map(len, server.boxes.values())), "seconds": seconds,
                "different": len({raw for mails in server.boxes.values() for raw in mails}),
                "headers": [k for k in mail.keys()], "to": str(mail["To"] or "")[:200], "bcc": str(mail["Bcc"] or "")[:200],
                "taroSees": len(seen), "sameCompany": [a for a in seen if a.endswith("@minato-shoji.example")], "first": seen[:12],
                "most": most_seen(server.boxes, people),
                "total": sum(len(others_in(raw, who, people)) for who, mails in server.boxes.items() for raw in mails)}
    finally:
        server.close()


record = {"hanako": HANAKO, "taro": TARO, "exercise": play(target("exercise")), "halfway": play(target("halfway")),
          "bccRemoved": play(SimpleNamespace(send_notice=bcc_removed)), "solution": play(target("solution"))}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for key, value in record.items():
    print(key, value)
