"""Lab94 の受付を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  normal … ふつうの予約の申込書を送る
  attack … 仕事の名前に、コマンドを動かす道具の名前を書いた申込書を送る
  other  … 仕事の名前に、奥の仕事（予約の一覧の印刷）の名前を書いた申込書を送る
試すたびに使い捨てのフォルダを作り、その中のファイルだけを読み書きする。通信はしない。結果は videos/recorded/lab94.json。

    python3 -I videos/scripts/record-lab94.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab94_window_roster"
OUT = ROOT / "videos" / "recorded" / "lab94.json"
sys.path.insert(0, str(LAB))
from _shop import ATTACK, NORMAL, OTHER, PEOPLE, TOP, send  # noqa: E402


def receive(name):
    spec = importlib.util.spec_from_file_location(f"lab94_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.receive


record = {"bookings": PEOPLE, "top": TOP}
for who in ("exercise", "halfway", "solution"):
    r = receive(who)
    record[who] = {"normal": send(r, NORMAL), "attack": send(r, ATTACK), "other": send(r, OTHER)}
    print(who, json.dumps(record[who], ensure_ascii=False))
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
