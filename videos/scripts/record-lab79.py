"""Lab79 のポイント交換を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  attack … 800 ポイントの太郎さんが、1 枚 → 4,294,968 枚の順に交換を頼む
  enough … 3,500 ポイントあるときに、3 枚の交換を頼む（直した後だけ）
  signed … 直す前のコードの箱を、符号つきの 32 ビット（c_int32）に替えて、3,000,000 枚を頼む（クイズの答え）
通信はしない（手元のメモリの中だけ）。結果は videos/recorded/lab79.json。

    python3 -I videos/scripts/record-lab79.py
"""
import importlib.util
import json
import sys
from ctypes import c_int32
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab79_integer_overflow"
OUT = ROOT / "videos" / "recorded" / "lab79.json"
sys.path.insert(0, str(LAB))
from _shop import Shop  # noqa: E402

HUGE = 4_294_968


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab79_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mod, counts, points=800):
    shop, rows = Shop(), []
    shop.points["taro"] = points
    for count in counts:
        status, text = mod.exchange(shop, "taro", count)
        rows.append({"count": count, "status": status, "text": text, "points": shop.points["taro"], "gifts": shop.gifts["taro"]})
    return rows


before, after, signed = load("exercise"), load("solution"), load("exercise")
signed.c_uint32 = c_int32
record = {
    "price": Shop.PRICE,
    "real": Shop.PRICE * HUGE,
    "exercise": {"attack": run(before, [1, HUGE])},
    "solution": {"attack": run(after, [1, HUGE]), "enough": run(after, [3], 3500)},
    "signed": run(signed, [3_000_000]),
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
