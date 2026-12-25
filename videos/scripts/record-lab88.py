"""Lab88 の旅館のサイトを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  plain  … ログインせずに、予約の一覧を開く
  attack … 同じことを、x-gate-passed: yes を足して
  staff  … おかみがログインして開く
  direct … 係を通らずに、ページの関数へ直接届いたとき
quiz は、直す前のコードの印だけを、長い決まった文字に変えて、その文字を付けて開いたとき（クイズの答え）。
marks は、直した後のサイトを 2 回起動したときの印。
通信はしない。結果は videos/recorded/lab88.json。

    python3 -I videos/scripts/record-lab88.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab88_internal_header"
OUT = ROOT / "videos" / "recorded" / "lab88.json"
sys.path.insert(0, str(LAB))
from _inn import Inn, Request  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab88_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def show(res, headers=None):
    status, body = res
    many = isinstance(body, list)
    return {"headers": headers or {}, "status": status, "body": body[:4] if many else body, "count": len(body) if many else 0}


def run(mod):
    page = "/staff/guests"
    mark = {"x-gate-passed": "yes"}
    return {
        "plain": show(Inn(mod).open(page)),
        "attack": show(Inn(mod).open(page, mark), mark),
        "staff": show(Inn(mod).open(page, cookies={"sid": "s-okami"})),
        "direct": show(mod.guests(Request(page), Inn(mod))),
    }


record = {n: run(load(n)) for n in ("exercise", "solution")}
long = load("exercise")
long.MARK = "yukimi-gate-8f3kq2vz"
mark = {"x-gate-passed": "yukimi-gate-8f3kq2vz"}
record["quiz"] = show(Inn(long).open("/staff/guests", mark), mark)
record["marks"] = [load("solution").MARK, load("solution").MARK]
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
