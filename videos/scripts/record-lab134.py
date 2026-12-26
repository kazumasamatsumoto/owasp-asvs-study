"""Lab134 の「連絡板のページを出す」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。学校も書き込みも架空のもの。結果は videos/recorded/lab134.json。

    python3 -I videos/scripts/record-lab134.py
"""
import importlib.util
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab134_nested_dolls"
OUT = ROOT / "videos" / "recorded" / "lab134.json"
sys.path.insert(0, str(LAB))
from _board import FAMILIES, NOTICE, WORDS, make_board, open_page  # noqa: E402

DEFAULT = sys.getrecursionlimit()


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab134_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name):
    t = target(name)
    limit = sys.getrecursionlimit()
    tries = {}
    for n in (10, 100, 900, 1000, 5000, 100_000):
        p = open_page(t, make_board(n))
        tries[str(n)] = {"status": p["status"], "rows": len(p["rows"]), "error": p["error"],
                         "deepest": max((d for d, _ in p["rows"]), default=None), "notice": (0, NOTICE) in p["rows"]}
    board = make_board(1000)
    seen = sum(open_page(t, board)["status"] == 200 for _ in range(FAMILIES))
    ok, ng = 0, 100_001  # ページが開く、いちばん長いしりとりを探す
    while ng - ok > 1:
        mid = (ok + ng) // 2
        ok, ng = (mid, ng) if open_page(t, make_board(mid))["status"] == 200 else (ok, mid)
    sys.setrecursionlimit(DEFAULT)
    return {"limit": limit, "tries": tries, "families_ok": seen, "families_ng": FAMILIES - seen, "longest_ok": ok}


record = {"python": platform.python_version(), "default_limit": DEFAULT, "families": FAMILIES, "notice": NOTICE, "words": WORDS,
          **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
