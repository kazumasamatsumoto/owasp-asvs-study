"""Lab135 の「献立表の印を付ける」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。学校も献立も架空のもの。結果は videos/recorded/lab135.json。

    python3 -I videos/scripts/record-lab135.py
"""
import importlib.util
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab135_zero_stations"
OUT = ROOT / "videos" / "recorded" / "lab135.json"
sys.path.insert(0, str(LAB))
from _menu import DISHES, FOODS, MENU, table  # noqa: E402

POST = "裏バイト 日給5万円"  # 掲示板の見張りに、同じ確かめ方を使ったら
WORD = "裏バイト"


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab135_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name):
    t = target(name)
    foods = {}
    for food in FOODS:
        rows = [{"name": n, "made_of": m, "place": m.find(food), "mark": k} for n, m, k in table(t, food)]
        foods[food] = {"has": sum(r["place"] != -1 for r in rows),
                       "missed": [r["name"] for r in rows if r["place"] != -1 and r["mark"] == "なし"],
                       "false_alarm": [r["name"] for r in rows if r["place"] == -1 and r["mark"] == "あり"]}
        if food == "卵":
            egg = rows
    return {"foods": foods, "egg": egg, "missed_total": sum(len(v["missed"]) for v in foods.values()),
            "post_front": t.mark(POST, WORD), "post_middle": t.mark("急募 " + POST, WORD)}


record = {"python": platform.python_version(), "days": len(MENU), "dishes": len(DISHES), "post": POST, "word": WORD,
          **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for k in ("exercise", "halfway", "solution"):
    r = record[k]
    print(k, r["missed_total"], r["post_front"], r["post_middle"], json.dumps(r["foods"], ensure_ascii=False))
print([(r["name"], r["place"], r["mark"]) for r in record["exercise"]["egg"] if r["place"] >= 0])
