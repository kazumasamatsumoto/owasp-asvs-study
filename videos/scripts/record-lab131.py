"""Lab131 の「予定ボードを作る」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。人もお店もアプリも架空のもの。結果は videos/recorded/lab131.json。

    python3 -I videos/scripts/record-lab131.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab131_open_curtain"
OUT = ROOT / "videos" / "recorded" / "lab131.json"
sys.path.insert(0, str(LAB))
from _board import AFTER, BEFORE, SHOP, exposed, play, requests  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab131_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name):
    app = play(target(name))
    old, new = app.boards[:BEFORE], app.boards[BEFORE:]
    hits = app.search("鍵")
    shop = app.boards[0]
    return {"shopVisibility": shop.visibility, "hits": len(hits), "first": hits[:4], "staffHits": len(app.search("鍵", viewer="太郎")),
            "exposedOld": len(exposed(old)), "exposedNew": len(exposed(new)), "mails": len(app.mails),
            "chosenPublic": sum(b.chosen and b.visibility == "public" for b in old), "chosenPrivate": sum(b.chosen and b.visibility == "private" for b in old),
            "grid": "".join("P" if b.visibility == "public" and b.chosen else "x" if b.visibility == "public" else "." for b in old)}


before, after = requests()
record = {"before": BEFORE, "after": AFTER, "shop": SHOP, "shopForm": before[0][1], "newUntouched": sum("visibility" not in f for _, f, _, _ in after),
          **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps({k: ({a: b for a, b in v.items() if a != "grid"} if isinstance(v, dict) else v) for k, v in record.items()}, ensure_ascii=False, indent=1))
