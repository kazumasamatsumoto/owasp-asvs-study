"""Lab44 の店を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  1. normal … alice が普通に買う
  2. minus  … mallory が、マグカップを -3 個
  3. zero   … mallory が、ヘッドホン 1 個とマグカップ -8 個（合計 0 円）
を、毎回新しい店で試し、返事と、注文の前後の残高・在庫を記録する。
動かすのは、このプロセスの中のオブジェクトだけ。名前・商品・値段は作り物。
結果は videos/recorded/lab44.json。

    python3 -I videos/scripts/record-lab44.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab44_negative_quantity"
OUT = ROOT / "videos" / "recorded" / "lab44.json"
TRIES = {
    "normal": ("alice", [("headphone", "1"), ("mug", "2")]),
    "minus": ("mallory", [("mug", "-3")]),
    "zero": ("mallory", [("headphone", "1"), ("mug", "-8")]),
}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab44_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "solution"):
    m = load(name)
    record["form"] = m.Shop.FORM
    record["price"] = m.Shop().price
    record[name] = {}
    for key, (user, cart) in TRIES.items():
        shop = m.Shop()
        before = {"wallet": shop.wallet[user], "stock": dict(shop.stock)}
        reply = shop.order(user, cart)
        after = {"wallet": shop.wallet[user], "stock": dict(shop.stock)}
        record[name][key] = {"user": user, "cart": cart, "reply": reply, "before": before, "after": after}

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
