"""Lab99 の「割引の Cookie」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  honest … 太郎さんが、もらった Cookie のまま、テレビのページを開く
  attack … 太郎さんが、Cookie を先頭から 1 か所ずつ書き換えて、安くなるまで開いてみる
店も人も手元のメモリの中だけのもの（labs/lab99_flip_cookie/_shop.py）で、通信はしない。鍵は動かすたびに作り直す。結果は videos/recorded/lab99.json。

    python3 -I videos/scripts/record-lab99.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab99_flip_cookie"
OUT = ROOT / "videos" / "recorded" / "lab99.json"
sys.path.insert(0, str(LAB))
from _shop import attack, honest  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab99_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "halfway", "solution"):
    m = target(name)
    record[name] = {"honest": honest(m), "attack": attack(m)}
    a = record[name]["attack"]
    print(name, record[name]["honest"], a["places"], len(a["tries"]), a["best"])
    for i, t in enumerate(a["tries"], 1):
        print("  ", i, t["status"], t["text"], t["price"])
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
