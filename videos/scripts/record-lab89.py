"""Lab89 の部品選びを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … ふだん（外の棚に、同じ名前のものは無い）
  attack … 外の棚に、同じ名前の 99.0.0 が置かれた
  empty  … attack のうえに、社内の棚が空の日
fallback は「社内の棚を先に見て、無ければ外の棚」に変えたもの（クイズの答え。この下に書いた関数）。
通信はしない。結果は videos/recorded/lab89.json。

    python3 -I videos/scripts/record-lab89.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab89_same_name"
OUT = ROOT / "videos" / "recorded" / "lab89.json"
sys.path.insert(0, str(LAB))
from _shelf import ATTACKED, COMPANY, PUBLIC, build, newest  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab89_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def fallback(name, company, public):
    return newest(company.get(name, []) or public.get(name, []))


CASES = {"normal": (COMPANY, PUBLIC), "attack": (COMPANY, ATTACKED), "empty": ({}, ATTACKED)}
record = {}
for who, choose in {"exercise": load("exercise").choose, "solution": load("solution").choose, "fallback": fallback}.items():
    record[who] = {}
    for case, shelves in CASES.items():
        result, site = build(choose, *shelves)
        record[who][case] = {"result": result, "parts": site.parts, "leaked": site.leaked}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
for who, cases in record.items():
    for case, r in cases.items():
        print(who, case, r["result"], [(p["name"], p["version"], p["shelf"]) for p in r["parts"]], len(r["leaked"]))
