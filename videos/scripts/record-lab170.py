"""Lab170 の、貸別荘のドアを、直す前・直した後・合鍵の番号を足して止めた版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も人も架空のもの。結果は videos/recorded/lab170.json。

    python3 -I videos/scripts/record-lab170.py
"""
import json
import platform
import sys
from dataclasses import replace
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab170_crow_invite"
OUT = ROOT / "videos" / "recorded" / "lab170.json"
sys.path.insert(0, str(LAB))
from _live import new_key, spare  # noqa: E402

VILLAS = 130  # 貸別荘の数（この Lab で決めた値）
NOON, NIGHT, END = "2026-12-27 12:00", "2026-12-27 21:00", "2027-03-31 23:59"
# ふつうの 1 年に、ドアに来た鍵の数（この Lab で決めた値）
YEAR = {"guest": 5_000, "staff": 600, "helper": 240, "expired": 80, "otherDoor": 60, "stopped": 20}


def load(name):
    env = {}
    exec(compile((LAB / f"{name}.py").read_text(), f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def doors(app, key, now=NIGHT):
    """130 軒を、順に回る。開いた数"""
    return sum(app.can_open(key, d, now) for d in range(1, VILLAS + 1))


def lost(app):
    """花子さんがスマホを落としてから、夜まで"""
    hanako = new_key("花子さん", None, END)
    helper = spare(hanako, "手伝いの人", END)
    before = {"hanako": doors(app, hanako, NOON), "helper": doors(app, helper, NOON)}
    kagerou = spare(hanako, "カゲロウさん", END)
    app.stop(hanako.number)
    result = {"before": before, "links": [[k.number, k.name] for k in kagerou.links], "stopped": sorted(app.stopped),
              "hanako": doors(app, hanako), "kagerou": doors(app, kagerou), "helper": doors(app, helper),
              "forged": doors(app, replace(kagerou, links=kagerou.links[1:]))}
    friend = spare(new_key("太郎さん", 52, END), "友だち", END)  # 1 軒だけの鍵の合鍵
    result["friend"] = doors(app, friend)
    fresh = new_key("花子さん", None, END)
    result["fresh"] = {"hanako": doors(app, fresh), "helper": doors(app, spare(fresh, "手伝いの人", END)),
                       "guest": app.can_open(new_key("太郎さん", 52, END), 52, NIGHT)}
    # 合鍵の番号も見つけて、止めた。その後で、落ちていた鍵から、もう 1 本作る
    app.stop(kagerou.number)
    again = spare(hanako, "カゲロウさん", END)
    result["quiz"] = {"stopped": sorted(app.stopped), "first": doors(app, kagerou), "again": doors(app, again), "number": again.number}
    return result


def year(app):
    staff, gone = new_key("掃除の係", None, END), new_key("やめた人", None, END)
    app.stop(gone.number)
    right = {k: 0 for k in YEAR}
    for kind, times in YEAR.items():
        for i in range(times):
            door = i % VILLAS + 1
            if kind == "guest":
                key, want = new_key("お客さん", door, END), True
            elif kind == "staff":
                key, want = staff, True
            elif kind == "helper":
                key, want = spare(staff, "手伝いの人", END), True
            elif kind == "expired":
                key, want = new_key("お客さん", door, NOON), False
            elif kind == "otherDoor":
                key, want = new_key("お客さん", door % VILLAS + 1, END), False
            else:
                key, want = gone, False
            right[kind] += app.can_open(key, door, NIGHT) == want
    return {"came": sum(YEAR.values()), "right": sum(right.values()), "detail": right}


record = {"python": platform.python_version(), "villas": VILLAS, "exercise": lost(load("exercise")), "solution": lost(load("solution")),
          "year": year(load("exercise")), "yearGood": year(load("solution"))}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
