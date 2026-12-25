"""Lab72 の「注文の画面と、注文の受け付け」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  page … ブラウザに渡る画面の見えない欄    own … そのまま「注文する」を押したとき    one … price を 1 に書き換えて送ったとき
  floor … 直す前のコードの前に「100 円より安ければ断る」を足しただけのとき（クイズの答え）
通信も支払いもしない（文字を渡すだけ）。結果は videos/recorded/lab72.json。

    python3 -I videos/scripts/record-lab72.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab72_hidden_price"
OUT = ROOT / "videos" / "recorded" / "lab72.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab72_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(order, body):
    code, reply = order(body)
    return {"sent": body, "code": code, "body": reply}


record = {}
for target in ("exercise", "solution"):
    mod = load(target)
    page = mod.cart_page("cake")
    record[target] = {
        "page": page.split("\n"),
        "own": run(mod.order, _shop.press_button(page)),
        "one": run(mod.order, "item=cake&price=1"),
    }

before = load("exercise").order


def floor_order(body):
    if int(_shop.read_form(body)["price"]) < 100:
        return 400, "値段が安すぎます"
    return before(body)


record["floor"] = [run(floor_order, f"item=cake&price={p}") for p in (1, 100)]
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
