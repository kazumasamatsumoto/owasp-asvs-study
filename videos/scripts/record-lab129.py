"""Lab129 の「予約を取り消す」のリンクを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。メールは外に送らない。キャンプ場も人もメール会社も架空のもの。結果は videos/recorded/lab129.json。

    python3 -I videos/scripts/record-lab129.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab129_opened_door"
OUT = ROOT / "videos" / "recorded" / "lab129.json"
sys.path.insert(0, str(LAB))
from _camp import COUNT, HANAKO, MAILERS, Camp, mailer_of  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab129_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def play(name):
    camp = Camp(target(name))
    camp.send_all()
    gone = camp.canceled()
    token = next(t for t, b in camp.bookings.items() if b["n"] == HANAKO)
    r = {"canceled": gone, "count": len(gone), "pushed": camp.pushed, "status": camp.find(token)["status"], "requests": len(camp.log),
         "log": [x for x in camp.log if token[:7] in x],
         "by": {m: {"all": sum(mailer_of(n) == m for n in range(1, COUNT + 1)), "gone": sum(mailer_of(n) == m for n in gone)} for m in MAILERS}}
    before = len(camp.log)
    r["person"] = {"page": camp.person_cancels(token), "log": camp.log[before:], "canceled": camp.canceled()}
    r["mail"] = camp.mail(token)
    return r


record = {"count": COUNT, "hanako": HANAKO, "agents": MAILERS, **{k: play(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
