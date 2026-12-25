"""Lab96 の「支払い方法を選んだときの処理」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  honest       … 30 人前を頼んで、そのまま払う
  attack       … 30 人前で注文を保存した後、かごを 1 人前に減らしてから、支払い方法を選んで払う
  after_paid   … 1 人前を払った後、かごを 30 人前に増やして、支払い方法を選び直す
  while_paying … 1 人前の支払いの画面を開いたまま、30 人前に増やして選び直し、前の画面で払う
お店も決済会社も手元のメモリの中だけのもの（labs/lab96_small_total/_shop.py）で、通信も支払いもしない。結果は videos/recorded/lab96.json。

    python3 -I videos/scripts/record-lab96.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab96_small_total"
OUT = ROOT / "videos" / "recorded" / "lab96.json"
sys.path.insert(0, str(LAB))
from _shop import after_paid, attack, honest, while_paying  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab96_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.choose_payment


record = {}
for name in ("exercise", "halfway", "solution"):
    f = target(name)
    record[name] = {"honest": honest(f), "attack": attack(f), "after_paid": after_paid(f), "while_paying": while_paying(f)}
    print(name, json.dumps(record[name], ensure_ascii=False))
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
