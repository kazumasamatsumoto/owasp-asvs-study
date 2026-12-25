"""Lab80 の受付の画面を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … shacho と jiro を聞く
  attack … 社長の暗証番号を、頭から 1 桁ずつ（0 から順に）聞く。「います」になったら次の桁へ
  star   … * だけを聞く（クイズの答え）
通信はしない（手元のメモリの中の架空の名簿だけ）。結果は videos/recorded/lab80.json。

    python3 -I videos/scripts/record-lab80.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab80_ldap_injection"
OUT = ROOT / "videos" / "recorded" / "lab80.json"
sys.path.insert(0, str(LAB))
from _directory import Directory  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab80_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def ask(mod, uid):
    directory = Directory()
    answer = mod.is_staff(directory, uid)
    return {"input": uid, "condition": directory.log[0], "answer": answer}


def guess_pin(mod):
    """頭から 1 桁ずつ当てる。1 桁も当たらなければ、そこで終わる。"""
    known, rows = "", []
    while len(known) < 4:
        for digit in "0123456789":
            rows.append(ask(mod, f"shacho)(doorPin={known}{digit}*"))
            if rows[-1]["answer"] == "います":
                known += digit
                break
        else:
            break
    return {"count": len(rows), "found": known, "rows": rows}


record = {
    name: {"normal": [ask(mod, "shacho"), ask(mod, "jiro")], "attack": guess_pin(mod), "star": ask(mod, "*")}
    for name, mod in (("exercise", load("exercise")), ("solution", load("solution")))
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
for name, r in record.items():
    print(name, r["normal"], r["star"], r["attack"]["count"], r["attack"]["found"])
    for row in r["attack"]["rows"]:
        print("  ", row)
