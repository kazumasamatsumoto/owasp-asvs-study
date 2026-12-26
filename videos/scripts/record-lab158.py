"""Lab158 の遊園地のチケットを、直す前・名前を " で囲む版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。遊園地もチケットも架空のもの。結果は videos/recorded/lab158.json。

    python3 -I videos/scripts/record-lab158.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab158_comma_name"
OUT = ROOT / "videos" / "recorded" / "lab158.json"
sys.path.insert(0, str(LAB))
from _live import KAGEROU, KAGEROU_QUOTE, PRICE, go, orders  # noqa: E402


def measure(source, typed):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    m = SimpleNamespace(**env)
    paid, text, shown = go(m, typed, "子ども", 1)
    list_ = orders()
    return {"typed": typed, "paid": paid, "text": text, "cells": text.split(","), "name": shown[0], "kind": shown[1], "count": shown[2], "worth": PRICE[shown[1]] * shown[2],
            "honest": go(m, "佐藤花子", "子ども", 1)[1:], "changed": go(m, "佐藤花子", "子ども", 1, lambda t: t.replace("1", "500"))[1:],
            "smith": go(m, "Smith, John", "大人", 2)[1:], "normal": {"tried": len(list_), "right": sum(go(m, *o)[2] == o for o in list_)}}


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
quote = bad
for a, b in [('f"{name},{kind},{count}"', "f'\"{name}\",{kind},{count}'"), ('text.split(",")', "next(csv.reader([text]))"), ("import hmac\n", "import csv\nimport hmac\n")]:
    assert quote.count(a) == 1
    quote = quote.replace(a, b)
record = {"python": platform.python_version(), "price": PRICE, "exercise": measure(bad, KAGEROU), "quote": measure(quote, KAGEROU_QUOTE), "quoteComma": measure(quote, KAGEROU), "solution": measure(good, KAGEROU), "solutionQuote": measure(good, KAGEROU_QUOTE)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
