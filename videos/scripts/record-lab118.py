"""Lab118 の家族アルバムを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

サーバーは手元（127.0.0.1）だけ。家族も写真も架空のもの。
結果は videos/recorded/lab118.json。

    python3 -I videos/scripts/record-lab118.py
"""
import importlib.util
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab118_short_link"
OUT = ROOT / "videos" / "recorded" / "lab118.json"
sys.path.insert(0, str(LAB))
from _album import FAMILIES, start  # noqa: E402
from client import open_links  # noqa: E402
from space_check import bits  # noqa: E402

TRIES = 100_000


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab118_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def scan(mod, width):
    """花子さんが友だちに 1 回だけリンクを送る。太郎さんのプログラムは、番号を順に 10 万回開く"""
    server = start(mod)
    try:
        hanako = next(iter(server.albums))
        [(_, friend, _)] = open_links(server, [hanako])
        found, curve, began = [], [0], time.perf_counter()
        for n, (link, status, album) in enumerate(open_links(server, (f"{k:0{width}}" for k in range(TRIES))), 1):
            if status == 200:
                found.append({"try": n, "link": link, "title": album["title"], "photos": album["photos"], "no": album["no"]})
            if n % 2000 == 0:
                curve.append(len(found))
        seconds = round(time.perf_counter() - began, 1)
        return {"hanako": hanako, "friend": friend, "tries": TRIES, "seconds": seconds, "perSecond": round(TRIES / seconds),
                "found": len(found), "photos": sum(f["photos"] for f in found), "hanakoTry": next((f["try"] for f in found if f["no"] == 0), None),
                "first": found[:6], "curve": curve, "bits": round(bits(list(server.albums)), 1)}
    finally:
        server.shutdown()
        server.server_close()


record = {"families": FAMILIES, "exercise": scan(target("exercise"), 5), "halfway": scan(target("halfway"), 8), "solution": scan(target("solution"), 5)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for which in ("exercise", "halfway", "solution"):
    print(which, record[which])
