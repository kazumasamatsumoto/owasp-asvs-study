"""Lab119 の病院の予約サイトを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

サーバーは手元（127.0.0.1）だけ。病院も患者さんも架空のもの。
結果は videos/recorded/lab119.json。

    python3 -I videos/scripts/record-lab119.py
"""
import importlib.util
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab119_unreturned_pen"
OUT = ROOT / "videos" / "recorded" / "lab119.json"
sys.path.insert(0, str(LAB))
from _clinic import CONNECTIONS, Clinic  # noqa: E402
from client import morning, reserve  # noqa: E402
from leak_check import leaks  # noqa: E402

PEOPLE = 120


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab119_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def timed(*form):
    began = time.perf_counter()
    status, message = reserve(*form)
    return {"status": status, "message": message, "seconds": round(time.perf_counter() - began, 2)}


def play(mod, month, day, times):
    """花子さんが予約 → 太郎さんが同じ間違いを times 回 → 花子さんがもう 1 件 → 朝の患者さん 120 人"""
    clinic = Clinic(mod)
    try:
        before = timed(clinic, "花子", 2, 10)
        began, tries = time.perf_counter(), []
        for n in range(1, times + 1):
            status, message = reserve(clinic, "太郎", month, day)
            tries.append({"try": n, "status": status, "message": message, "left": clinic.pool.qsize()})
        seconds = round(time.perf_counter() - began, 3)
        after = timed(clinic, "花子", 2, 17)
        crowd = morning(clinic, PEOPLE)
        return {"month": month, "day": day, "times": times, "before": before, "tries": tries[:10], "kinds": sorted({(t["status"], t["message"]) for t in tries}),
                "seconds": seconds, "left": clinic.pool.qsize(), "after": after, "ok": crowd.count(200), "stopped": crowd.count(503)}
    finally:
        clinic.close()


ex, half, sol = target("exercise"), target("halfway"), target("solution")
record = {"connections": CONNECTIONS, "people": PEOPLE,
          "exercise": play(ex, 2, 30, 10), "halfway30": play(half, 2, 30, 10), "halfwayEmpty": play(half, 2, None, 10), "solution": play(sol, 2, 30, 1000),
          "leaks": {"exercise": leaks(ex), "halfway": leaks(half), "solution": leaks(sol)}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for key, value in record.items():
    print(key, value)
