"""Lab141 の給与明細アプリで、600 人に同じパスワードを 1 回ずつ試した結果を、直す前（exercise）・長さだけ・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も社員も架空のもの。結果は videos/recorded/lab141.json。

    python3 -I videos/scripts/record-lab141.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab141_same_closet"
OUT = ROOT / "videos" / "recorded" / "lab141.json"
sys.path.insert(0, str(LAB))
from _payroll import HANAKO, STAFF, Payroll, one_each, steps  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab141_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.acceptable


GUESSES = {"short": "Winter2026!", "long": "Winter2026!!!!!"}
RULES = {"exercise": target("exercise"), "length_only": lambda p, name: 15 <= len(p) <= 128, "solution": target("solution")}
record = {"staff": STAFF, "guesses": GUESSES, "hanako": [{"password": p, "ok": bool(RULES["exercise"](p, HANAKO))} for p in steps("winter", 2026, "!")]}
for name, rule in RULES.items():
    app = Payroll(rule)
    r = {k: one_each(app, g) for k, g in GUESSES.items()}
    more = [len(one_each(app, g)) for g in ("Password2026!", "Yukidoke2026!")]
    record[name] = {**{k: len(v) for k, v in r.items()}, "hanako": HANAKO in r["short"] + r["long"], "opened": [int(n[5:]) if n != HANAKO else 0 for n in r["short"] + r["long"]],
                    "more": more, "locked": sum(m >= 5 for m in app.misses.values())}
CHECKS = ["Winter2026!", "Winter2026!!!!!", "Yukidoke2026!!!", "mikankotatsudenwakumo"]
record["checks"] = [{"password": p, "before": bool(RULES["exercise"](p, HANAKO)), "after": bool(RULES["solution"](p, HANAKO))} for p in CHECKS]
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
