"""Lab81 のお店のサイトを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  links   … 12 月 28 日 10:00 に、トップページに出るリンク
  y2026   … リンクのとおり、去年の福袋のページを開く
  y2027   … URL の 2026 を 2027 に変えて開く
  y2028   … サーバーに無いページを開く（返事を比べるため）
  photo   … 2027 の福袋の写真の URL を、直接開く（クイズの答え）
  newYear … 元日 0:00 に、2027 のページを開く
通信はしない（手元のメモリの中の架空のお店だけ）。結果は videos/recorded/lab81.json。

    python3 -I videos/scripts/record-lab81.py
"""
import importlib.util
import json
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab81_unlinked_page"
OUT = ROOT / "videos" / "recorded" / "lab81.json"
sys.path.insert(0, str(LAB))
NOW = datetime(2026, 12, 28, 10, 0)
NEW_YEAR = datetime(2027, 1, 1, 0, 0)


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab81_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def visit(mod, path, now):
    status, body = mod.open_page(path, now)
    return {"now": now.strftime("%Y-%m-%d %H:%M"), "path": path, "status": status, "body": body}


def run(mod):
    return {
        "links": mod.links(NOW),
        "y2026": visit(mod, "/fukubukuro/2026", NOW),
        "y2027": visit(mod, "/fukubukuro/2027", NOW),
        "y2028": visit(mod, "/fukubukuro/2028", NOW),
        "photo": visit(mod, "/img/fukubukuro-2027.jpg", NOW),
        "newYear": visit(mod, "/fukubukuro/2027", NEW_YEAR),
    }


record = {name: run(load(name)) for name in ("exercise", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
