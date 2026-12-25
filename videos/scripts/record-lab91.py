"""Lab91 の注文のページを、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  normal    … 花子さんが、お店の地図の窓で、実家を選ぶ
  attack    … おみくじのページが、開いたお店の窓に「届け先」の知らせを送る
  lookalike … 攻撃者が、地図の窓に似た名前のサイトから、同じ知らせを送る（クイズの答え）
ブラウザは手元のメモリの中だけのまね（labs/lab91_window_message/_window.py）で、通信はしない。
結果は videos/recorded/lab91.json。

    python3 -I videos/scripts/record-lab91.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab91_window_message"
OUT = ROOT / "videos" / "recorded" / "lab91.json"
sys.path.insert(0, str(LAB))
from _window import LOOKALIKE, MAP, OMIKUJI, PARENTS, THIEF, shop_and_buy  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab91_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


CASES = {"normal": (MAP, PARENTS), "attack": (OMIKUJI, THIEF), "lookalike": (LOOKALIKE, THIEF)}
record = {who: {case: shop_and_buy(load(who).on_message, *args) for case, args in CASES.items()} for who in ("exercise", "halfway", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
for who, cases in record.items():
    for case, r in cases.items():
        print(who, case, r["sender"], r["opened"], "→", r["slip"])
