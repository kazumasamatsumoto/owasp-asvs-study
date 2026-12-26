"""Lab133 の「第 no 話を開く」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。作品も登場人物も架空のもの。結果は videos/recorded/lab133.json。

    python3 -I videos/scripts/record-lab133.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab133_round_bookshelf"
OUT = ROOT / "videos" / "recorded" / "lab133.json"
sys.path.insert(0, str(LAB))
from _comic import CULPRIT, PUBLISHED, TITLE, TOTAL, sweep, visit  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab133_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name):
    t = target(name)
    rows = sweep(t)
    early = [r for r in rows if r["no"] and r["no"] > PUBLISHED]
    return {"tries": {str(no): visit(t, f"/comic/7/{no}") for no in (48, 49, 0, -1, -2, -11, -12, -60)},
            "swept": len(rows), "early": sorted({r["no"] for r in early}), "opened": sorted({r["no"] for r in rows if r["no"]}),
            "errors": sum(r["status"] == 500 for r in rows)}


record = {"title": TITLE, "total": TOTAL, "published": PUBLISHED, "culprit": CULPRIT, **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
