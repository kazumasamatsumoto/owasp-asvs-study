"""Lab90 のお問い合わせフォームを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … ふつうの問い合わせ
  attack … メールアドレスの欄に、改行と Bcc の行（120 人）を足したもの
part は、同じアドレスを Python のメールの部品（EmailMessage）にそのまま入れたときのエラー。
通信はしない。結果は videos/recorded/lab90.json。

    python3 -I videos/scripts/record-lab90.py
"""
import importlib.util
import json
import sys
from email.message import EmailMessage
from pathlib import Path
from urllib.parse import parse_qs

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab90_mail_header"
OUT = ROOT / "videos" / "recorded" / "lab90.json"
sys.path.insert(0, str(LAB))
from _shop import ATTACK, NORMAL, SHOP, post  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab90_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


CASES = {"normal": NORMAL, "attack": ATTACK}
record = {"shop": SHOP, "sent": {}}
for case, body in CASES.items():
    form = {k: v[0] for k, v in parse_qs(body).items()}
    record["sent"][case] = {"raw": body[:90], "email_lines": [x[:60] for x in form["email"].split("\r\n")], "message": form["message"]}
for who in ("exercise", "solution"):
    build_mail, record[who] = load(who).build_mail, {}
    for case, body in CASES.items():
        screen, boxes = post(build_mail, body)
        form = {k: v[0] for k, v in parse_qs(body).items()}
        raw = build_mail(form["email"], form["message"])
        head = raw.replace("\r\n", "\n").split("\n\n")[0].split("\n") if raw else []
        others = [a for a in boxes if a != SHOP]
        record[who][case] = {"screen": screen, "head": [x[:60] for x in head], "shop": SHOP in boxes, "others": len(others), "first": others[:3], "mail": next(iter(boxes.values()), None)}
        if others:
            record[who][case]["mail_other"] = boxes[others[0]]
try:
    EmailMessage()["Reply-To"] = parse_qs(ATTACK)["email"][0]
    record["part"] = "通った"
except ValueError as e:
    record["part"] = f"ValueError: {e}"
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
