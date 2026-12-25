"""Lab73 の「ログインと、ケーキのページ」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  url … ログインした花子さんの画面の URL    own … 花子さんが見るページ    friend … その URL を送られた友だち（Cookie なし）が見るページ
  log … アクセスログに残る 1 行    long … 直す前のコードのまま、印を約 4 倍の長さ（22 文字 → 86 文字）にしただけのとき（クイズの答え）
通信はしない（文字を渡すだけ）。結果は videos/recorded/lab73.json。

    python3 -I videos/scripts/record-lab73.py
"""
import importlib.util
import json
import secrets
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab73_session_in_url"
OUT = ROOT / "videos" / "recorded" / "lab73.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab73_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mod):
    store = _shop.Store()
    reply = mod.login(store, "hanako")
    url = reply["Location"]
    return {
        "url": url,
        "own": mod.show(store, url, _shop.browser_cookie(reply)),
        "friend": mod.show(store, url, ""),
        "log": _shop.access_log(url),
    }


record = {name: run(load(name)) for name in ("exercise", "solution")}
longer = load("exercise")
longer.new_sid = lambda: secrets.token_urlsafe(64)
record["long"] = run(longer)
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
