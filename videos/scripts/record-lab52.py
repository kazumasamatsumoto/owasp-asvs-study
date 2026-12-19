"""Lab52 のメッセージカードの見本を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … ふつうの文を書いたとき
  probe  … 文に {{ order.total }} を書いたとき（差し込まれるかを確かめる）
  secret … 文に {{ order.__init__.__globals__.DB_PASSWORD }} を書いたとき
差し込みは手元のメモリの中の架空の注文と、架空の鍵・パスワードにだけ行う（通信はしない）。結果は videos/recorded/lab52.json。

    python3 -I videos/scripts/record-lab52.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab52_template_injection"
OUT = ROOT / "videos" / "recorded" / "lab52.json"
sys.path.insert(0, str(LAB))
from _shop import Order  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab52_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


MESSAGES = {
    "normal": "お誕生日おめでとう！",
    "probe": "合計 {{ order.total }} 円",
    "secret": "{{ order.__init__.__globals__.DB_PASSWORD }}",
    "key": "{{ order.__init__.__globals__.SECRET_KEY }}",
    "quiz": "{{ order.to }} より",
}

record = {}
for name in ("exercise", "solution"):
    f = load(name).card_preview
    record[name] = {}
    for k, msg in MESSAGES.items():
        order = Order(to="山田 花子", item="紅茶のセット", total=4800)
        record[name][k] = {"message": msg, "card": f(order, msg)}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(OUT.read_text())
