"""Lab26 のクーポン処理を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

作り物のクーポン「WELCOME-1000」（1 回だけ 1000 円引き）を使う。
  1. ふつうの使い方：同じクーポンを 1 回ずつ順番に 2 回使う（2 回目は断られるか）
  2. 攻撃：同じクーポンを 10 個の注文で同時に使う（このメモリ上の Shop にだけ送る）
を記録する。結果は videos/recorded/lab26.json。

    python3 -I videos/scripts/record-lab26.py
"""
import importlib.util
import json
import threading
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab26_race_condition"
OUT = ROOT / "videos" / "recorded" / "lab26.json"
CODE = "WELCOME-1000"
N = 10


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab26_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def at_once(m, shop):
    start = threading.Barrier(N)
    results = {}

    def one(i):
        start.wait()
        results[i] = m.apply_coupon(shop, CODE, f"order-{i:02d}")

    threads = [threading.Thread(target=one, args=(i,)) for i in range(1, N + 1)]
    t0 = time.perf_counter()
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    ms = round((time.perf_counter() - t0) * 1000)
    return [{"order": f"order-{i:02d}", "ok": results[i]} for i in range(1, N + 1)], ms


record = {"code": CODE, "n": N}
for name in ("exercise", "solution"):
    m = load(name)
    shop = m.Shop([CODE])
    seq = [m.apply_coupon(shop, CODE, "order-A"), m.apply_coupon(shop, CODE, "order-B")]
    shop = m.Shop([CODE])
    rows, ms = at_once(m, shop)
    ok = sum(r["ok"] for r in rows)
    record[name] = {
        "sequential": seq,
        "atOnce": rows,
        "ok": ok,
        "discountYen": len(shop.discounts) * m.DISCOUNT,
        "ms": ms,
    }

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
