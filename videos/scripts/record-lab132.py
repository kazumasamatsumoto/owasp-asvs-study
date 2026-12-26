"""Lab132 の「お金を送る」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。人もお店も架空のもの。結果は videos/recorded/lab132.json。

    python3 -I videos/scripts/record-lab132.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab132_scissors_and_tape"
OUT = ROOT / "videos" / "recorded" / "lab132.json"
sys.path.insert(0, str(LAB))
from _wallet import BEFORE, CUSTOMERS, HANAKO, LUNCH, SHOP, TARO, clock, lunch, pair, unpaid  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab132_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def entry(e):
    return {"what": e["what"], "at": clock(e["at"]), "done": None if e["done"] is None else clock(e["done"])}


def run(name):
    t = target(name)
    p, apart, day = pair(t), pair(t, same=False), lunch(t)
    meals = [e for e in day.log if e["what"] == "昼ごはん"]
    return {"pair": [entry(e) for e in p.log], "pairHeld": p.held, "pairRetries": getattr(p, "retries", 0),
            "apart": [entry(e) for e in apart.log],
            "taro": [entry(e) for e in day.log if e["who"] == "太郎"], "hanako": [entry(e) for e in day.log if e["who"] == HANAKO],
            "mealUnpaid": len(unpaid(day, "昼ごはん")), "busUnpaid": len(unpaid(day, "帰りのバス")), "held": len(day.held),
            "mealSlowest": max((round(e["done"] - e["at"], 1) for e in meals if e["done"] is not None)),
            "grid": "".join("x" if e["done"] is None else "o" for e in meals)}


calm = lunch(target("exercise"), trouble=False)
record = {"customers": CUSTOMERS, "before": BEFORE, "price": LUNCH, "shop": SHOP, "taro": TARO, "calmUnpaid": len(unpaid(calm, "昼ごはん")) + len(unpaid(calm, "帰りのバス")),
          **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps({k: ({a: b for a, b in v.items() if a != "grid"} if isinstance(v, dict) else v) for k, v in record.items()}, ensure_ascii=False, indent=1))
