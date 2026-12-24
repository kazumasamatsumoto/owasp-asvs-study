"""Lab63 の会員情報の API を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  shop   … 花子さんが、お店の画面（https://shop.example）を開いた
  kensho … 花子さんが、懸賞のページ（https://kensho.example）を開いた
  mimic  … 花子さんが、名前の前半だけ同じサイト（https://shop.example.kensho.example）を開いた
star は「どこでもよい（*）」と答えた場合。prefix は、許可リストと前方一致で比べた場合（クイズの答え）。
ブラウザは labs/lab63_cors_reflect/_web.py のまねで、通信はしない。結果は videos/recorded/lab63.json。

    python3 -I videos/scripts/record-lab63.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab63_cors_reflect"
OUT = ROOT / "videos" / "recorded" / "lab63.json"
sys.path.insert(0, str(LAB))
from _web import Browser  # noqa: E402

PAGES = {"shop": "https://shop.example", "kensho": "https://kensho.example", "mimic": "https://shop.example.kensho.example"}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab63_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mod):
    return {k: Browser("sid-hanako").fetch(page, mod.me) for k, page in PAGES.items()}


star = load("exercise")
star.cors = lambda origin: {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Credentials": "true"}

prefix = load("exercise")
reflect = prefix.cors
prefix.cors = lambda origin: reflect(origin) if origin.startswith("https://shop.example") else {}

record = {"exercise": run(load("exercise")), "solution": run(load("solution")), "star": run(star), "prefix": run(prefix)}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
