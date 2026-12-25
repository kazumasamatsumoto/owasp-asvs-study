"""Lab67 の注文を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。3,200 円のケーキ。

  enough … 残高 5,000 円の券      short … 残高 300 円の券      attack … 番号の欄に「あ」
  down_short … 残高の係が止まった日に、残高 300 円の券
  digits_first … 直す前のコードの前に「数字（isdigit）でなければ断る」を足しただけのとき（クイズの答え）
通信はしない。結果は videos/recorded/lab67.json。

    python3 -I videos/scripts/record-lab67.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab67_fail_open"
OUT = ROOT / "videos" / "recorded" / "lab67.json"
sys.path.insert(0, str(LAB))
import _gift  # noqa: E402

PRICE = 3200
CASES = {"enough": ("1001", False), "short": ("1002", False), "attack": ("あ", False), "down_short": ("1002", True)}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab67_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(order, card, down=False):
    _gift.state["down"] = down
    try:
        code, body = order(PRICE, card)
    finally:
        _gift.state["down"] = False
    return {"card": card, "down": down, "code": code, "body": body}


record = {"price": PRICE}
for target in ("exercise", "solution"):
    order = load(target).order
    record[target] = {key: run(order, *case) for key, case in CASES.items()}

try:
    _gift.balance("あ")
except ValueError as e:
    record["error"] = f"{type(e).__name__}: {e}"

before = load("exercise").order
digits_first = lambda price, card: before(price, card) if card.isdigit() else (400, "数字で書いてください")  # noqa: E731
record["digits_first"] = {
    "a": run(digits_first, "あ"),
    "square": {**run(digits_first, "²"), "isdigit": "²".isdigit()},
    "down_short": run(digits_first, "1002", True),
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
