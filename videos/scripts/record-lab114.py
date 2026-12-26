"""Lab114 の「資料を開く」ページを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

サーバーは手元（127.0.0.1）だけ。健診の結果 260 人分は、一時フォルダに書いた架空のもの。
結果は videos/recorded/lab114.json。

    python3 -I videos/scripts/record-lab114.py
"""
import importlib.util
import json
import sys
import tempfile
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab114_cut_once"
OUT = ROOT / "videos" / "recorded" / "lab114.json"
sys.path.insert(0, str(LAB))
from _site import PEOPLE, make_files, start  # noqa: E402
from clean_check import tricks  # noqa: E402

NAMES = {
    "normal": "mikata.txt",
    "plain": "../kekka/0147.txt",
    "nested": "....//kekka/0147.txt",
    "triple": "......///kekka/0147.txt",
}
PREFIX = {"plain": "../", "nested": "....//", "triple": "......///"}


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab114_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def get(server, name):
    try:
        with urlopen(f"http://127.0.0.1:{server.server_port}/shiryo?name={quote(name, safe='./')}") as r:
            return {"status": r.status, "body": r.read().decode()}
    except HTTPError as e:
        with e:
            return {"status": e.code, "body": e.read().decode()}


record = {"people": PEOPLE, "names": NAMES}
for which in ("exercise", "halfway", "solution"):
    mod = target(which)
    with tempfile.TemporaryDirectory() as tmp:
        server = start(mod.read_page, make_files(tmp))
        rec = {k: get(server, n) for k, n in NAMES.items()}
        # 受診番号 0001〜 を順に開いて、結果が読めた人数を数える
        rec["read"] = {k: sum("受診番号" in get(server, f"{p}kekka/{no:04}.txt")["body"] for no in range(1, PEOPLE + 1)) for k, p in PREFIX.items()}
        if hasattr(mod, "clean"):
            rec["cleaned"] = {k: mod.clean(n) for k, n in NAMES.items()}
        server.shutdown()
        server.server_close()
    record[which] = rec
record["tricks"] = {bad: tricks(lambda s, b=bad: s.replace(b, ""), bad) for bad in ("../", "<script>")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
