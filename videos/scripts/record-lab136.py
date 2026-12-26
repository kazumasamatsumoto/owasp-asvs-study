"""Lab136 の「鍵が開く夜を決める」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。旅館も予約も架空のもの。結果は videos/recorded/lab136.json。

    python3 -I videos/scripts/record-lab136.py
"""
import importlib.util
import json
import platform
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab136_five_fingers"
OUT = ROOT / "videos" / "recorded" / "lab136.json"
sys.path.insert(0, str(LAB))
from _ryokan import BEFORE, BOOKINGS, DAYS, FIRST, HANAKO, ROOMS, month, opens  # noqa: E402

TIMES = [datetime(2027, 1, 10, 23), datetime(2027, 1, 11, 23), datetime(2027, 1, 12, 10), datetime(2027, 1, 12, 23)]


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab136_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def idx(night):
    return (night - FIRST).days


def run(name):
    t = target(name)
    m = month(t)
    return {"nights": [d.day for d in t.nights(BEFORE.check_in, BEFORE.check_out)],
            "before": [opens(t, BEFORE, n) for n in TIMES], "hanako": [opens(t, HANAKO, n) for n in TIMES],
            **{k: [[s.room, idx(n)] for s, n in v] for k, v in m.items()},
            "guests": {k: len({s for s, _ in v}) for k, v in m.items()}}


record = {"python": platform.python_version(), "rooms": ROOMS, "days": DAYS, "stays": len(BOOKINGS),
          "bookings": [[s.room, idx(s.check_in), idx(s.check_out)] for s in BOOKINGS],
          "times": [f"{n.day} 日 {n.hour}:00" for n in TIMES],
          **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(record["stays"], record["times"])
for k in ("exercise", "halfway", "solution"):
    r = record[k]
    print(k, r["nights"], r["before"], r["hanako"], {x: len(r[x]) for x in ("intruded", "free", "locked_out")}, r["guests"])
