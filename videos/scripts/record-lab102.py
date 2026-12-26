"""Lab102 の「福袋のページの片付けと、ログインの Cookie」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  year … 去年の福袋のページを片付ける → 1 年後、知らない人が空いた名前を取る → 会員が去年のメールのリンクを開く
お店も人もクラウドも手元のメモリの中だけのもの（labs/lab102_leftover_signpost/_shop.py）で、通信はしない。結果は videos/recorded/lab102.json。

    python3 -I videos/scripts/record-lab102.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab102_leftover_signpost"
OUT = ROOT / "videos" / "recorded" / "lab102.json"
sys.path.insert(0, str(LAB))
from _shop import year  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab102_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "halfway", "solution"):
    record[name] = year(target(name))
    print(name, record[name])
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
