"""Lab19 の after_login を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

作り物のお店 https://shop.example/login で、戻り先 next に次の値を渡し、
返った Location と、ブラウザがそれを読んで行き着く先（urljoin で解決。\\ は / として扱う）を記録する。
  1. /mypage（ふつうの戻り先）
  2. https://evil.example/login（よそのサイト）
  3. //evil.example/login（// で始まる）
  4. /\\evil.example（\\ が混ざる）
結果は videos/recorded/lab19.json。ネットワークには出ない。

    python3 -I videos/scripts/record-lab19.py
"""
import importlib.util
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab19_open_redirect"
OUT = ROOT / "videos" / "recorded" / "lab19.json"
SITE = "https://shop.example/login"
CASES = [
    ("normal", "/mypage"),
    ("absolute", "https://evil.example/login"),
    ("scheme_relative", "//evil.example/login"),
    ("backslash", "/\\evil.example"),
]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab19_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name):
    m = load(name)
    out = {}
    for key, nxt in CASES:
        loc = m.after_login(nxt)
        dest = urljoin(SITE, loc.replace("\\", "/"))
        out[key] = {"next": nxt, "location": loc, "dest": dest, "host": urlsplit(dest).hostname}
    return out


record = {"site": SITE, **{n: run(n) for n in ("exercise", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
