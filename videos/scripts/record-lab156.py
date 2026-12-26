"""Lab156 のスマホ決済を、直す前・nan と == でくらべる版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。決済も町も架空のもの。結果は videos/recorded/lab156.json。

    python3 -I videos/scripts/record-lab156.py
"""
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab156_purple_yen"
OUT = ROOT / "videos" / "recorded" / "lab156.json"
sys.path.insert(0, str(LAB))
from _town import CART, NORMAL, START, WRONG, shopping  # noqa: E402


def measure(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    pay = env["pay"]

    def one(balance, text):
        try:
            return str(pay(balance, text))
        except ValueError:
            return "断る"

    seen, got = shopping(pay, "nan")
    right = sum(one(b, t) == "断る" if int(t) > b else float(one(b, t)) == b - int(t) for b, t in NORMAL)
    return {"first": one(START, "nan"), "seen": [str(x) for x in seen[:4]], "last": str(seen[-1]),
            "bought": len(got), "total": sum(y for _, y in got), "items": got[:3],
            "wrong": {t: one(START, t) for t in WRONG}, "normal": {"tried": len(NORMAL), "right": right}}


nan = float("nan")
bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
line = "    yen = float(text)\n"
assert bad.count(line) == 1
equal = bad.replace(line, line + '    if yen == float("nan"):\n        raise ValueError("払えません")\n')
record = {"python": platform.python_version(), "start": START, "cart": len(CART), "cartItems": CART[:6],
          "compare": {"nan <= 0": nan <= 0, "nan > 500": nan > 500, "98000 > nan": 98000 > nan, "nan == nan": nan == nan, "1 <= nan": 1 <= nan},
          "minus": str(500 - nan), "json": str(json.loads('{"yen": NaN}')),
          "exercise": measure(bad), "equal": measure(equal), "solution": measure(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
