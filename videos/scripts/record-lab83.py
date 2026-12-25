"""Lab83 のおせちのお店を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal  … 花子が年越しそばの 1,200 円を払い、決済会社が署名つきの知らせを送る
  attack  … 太郎が 1 円も払わず、自分で書いた知らせを送る（署名なし）
  oneYen  … 決済会社に 1 円だけ払ったときの、本物の知らせ
  changed … 花子の本物の知らせの、注文番号だけを 102 に書き換えて送る（クイズの答え）
通信はしない（手元のメモリの中の架空のお店だけ）。結果は videos/recorded/lab83.json。

    python3 -I videos/scripts/record-lab83.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab83_fake_payment_notice"
OUT = ROOT / "videos" / "recorded" / "lab83.json"
sys.path.insert(0, str(LAB))
from _shop import PaymentCompany, new_shop, price, state  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab83_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def send(mod, no, make):
    """新しいお店に知らせを 1 通送り、返事と、注文 no のその後を記録する。"""
    db, company = new_shop(), PaymentCompany()
    body, sign = make(company)
    status, result = mod.notice(db, body, sign)
    return {"body": body, "sign": sign, "status": status, "result": result, "received": company.received,
            "order": {"no": no, "yen": price(db, no), "state": state(db, no)}}


def changed(company):
    body, sign = company.pay(101, 1200)
    return body.replace("101", "102"), sign


def run(mod):
    fake = json.dumps({"order": 102, "yen": 30000, "status": "paid"})
    return {
        "normal": send(mod, 101, lambda c: c.pay(101, 1200)),
        "attack": send(mod, 102, lambda c: (fake, "")),
        "oneYen": send(mod, 102, lambda c: c.pay(102, 1)),
        "changed": send(mod, 102, changed),
    }


record = {name: run(load(name)) for name in ("exercise", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
