"""Lab144 のファミレスで、席のタブレットから名前を送った結果を、直す前（exercise）・危ない名前を断るだけ・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。店も人も架空のもの。結果は videos/recorded/lab144.json。

    python3 -I videos/scripts/record-lab144.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab144_obedient_waiter"
OUT = ROOT / "videos" / "recorded" / "lab144.json"
sys.path.insert(0, str(LAB))
from _shop import saturday_night  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab144_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


bad, good = target("exercise").tap, target("solution").tap


def deny(shop, do, table):
    """クイズ用：危ない名前を 2 つ断るだけの店"""
    return (403, "それは、できません") if do in ("free_bill", "finish_day") else bad(shop, do, table)


def state(shop):
    return {"tables": len(shop.orders), "dishes": shop.dishes(), "sales": shop.sales(), "mine": shop.yen(12)}


record = {"start": state(saturday_night())}
for name, tap in (("exercise", bad), ("deny", deny), ("solution", good)):
    record[name] = {}
    for do in ("water", "total", "free_bill", "finish_day", "__init__"):
        shop = saturday_night()
        status, message = tap(shop, do, 12)
        record[name][do] = {"status": status, "message": message, "after": state(shop)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
