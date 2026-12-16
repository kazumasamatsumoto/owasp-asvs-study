"""Lab46 の経費の承認を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  matrix … 役職（一般・部長・経理）×（他人の申請・本人の申請）の 6 マスを、毎回新しいアプリで approve する
  tests  … labs/run.py で動くテストのうち、「通るはずの人」中心の 3 つだけを、直す前のコードに対して動かした結果
  quiz   … クイズの式（括弧を付けただけ）を、mallory → bob と carol → carol の申請で評価した結果
動かすのは、このプロセスの中のオブジェクトだけ。名前・金額は作り物。
結果は videos/recorded/lab46.json。

    python3 -I videos/scripts/record-lab46.py
"""
import importlib.util
import json
import os
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab46_wrong_condition"
OUT = ROOT / "videos" / "recorded" / "lab46.json"
PAIRS = [("mallory", "bob"), ("mallory", "mallory"), ("alice", "bob"), ("alice", "alice"), ("carol", "bob"), ("carol", "carol")]
EASY = ["test_manager_approves_staff", "test_accounting_approves_staff", "test_staff_cannot_approve_own"]
QUIZ = '(user["role"] == "accounting" or "manager") and req["owner"] != user["name"]'


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab46_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "solution"):
    m = load(name)
    rows = []
    for login, owner in PAIRS:
        app = m.Expenses()
        reply = app.approve(login, owner)
        rows.append({"login": login, "role": app.users[login]["role"], "owner": owner, "yen": app.requests[owner]["yen"],
                     "reply": reply, "approved_by": app.requests[owner]["approved_by"]})
    record[name] = rows

os.environ["ASVS_LAB_TARGET"] = "exercise"
T = load("test_lab").TestWrongCondition
record["tests"] = []
for t in EASY:
    r = unittest.TestResult()
    T(t).run(r)
    record["tests"].append({"name": t, "ok": r.wasSuccessful() and r.testsRun == 1})

record["quiz"] = {"expr": QUIZ, "rows": []}
for login, owner in (("mallory", "bob"), ("carol", "carol")):
    app = load("exercise").Expenses()
    env = {"user": app.users[login], "req": app.requests[owner]}
    record["quiz"]["rows"].append({"login": login, "owner": owner, "result": eval(QUIZ, env)})

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
