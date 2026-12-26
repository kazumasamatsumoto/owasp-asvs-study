"""Lab157 のチケット売り場を、直す前・「%」だけを断る版・直した後で動かして録る。

手元の Python と、メモリの中の SQLite だけで動かす（ネットワークにはつながない）。売り場もチケットも架空のもの。結果は videos/recorded/lab157.json。

    python3 -I videos/scripts/record-lab157.py
"""
import json
import platform
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab157_joker_card"
OUT = ROOT / "videos" / "recorded" / "lab157.json"
sys.path.insert(0, str(LAB))
from _live import CODES, HANAKO, PRICE, SEATS, WRONG, grab, open_shop, seat  # noqa: E402


def measure(source, text):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    claim = env["claim"]

    def one(db, code, who="カゲロウ"):
        try:
            return claim(db, code, who)
        except ValueError as e:
            return str(e)

    got, db = grab(claim, text)
    normal = open_shop()
    right = sum(one(normal, c.lower() if i % 2 else c, f"客{i}") == seat(i) for i, c in enumerate(CODES[:240]))
    return {"typed": text, "first": got[:6], "last": got[-1:], "got": len(got), "yen": len(got) * PRICE, "percent": one(open_shop(), "%"),
            "hanako": one(db, CODES[HANAKO], "花子"), "twice": one(normal, CODES[HANAKO]),
            "lower": one(open_shop(), CODES[HANAKO].lower(), "花子"),
            "wrong": {t: one(open_shop(), t) for t in WRONG}, "normal": {"tried": 240, "right": right}}


def like(value, pattern):
    return bool(sqlite3.connect(":memory:").execute("SELECT ? LIKE ?", (value, pattern)).fetchone()[0])


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
line = "    row = db.execute(\n"
assert bad.count(line) == 1
percent = bad.replace(line, '    if "%" in code:\n        raise ValueError("コードが違います")\n' + line)
c = CODES[HANAKO]
record = {"python": platform.python_version(), "sqlite": sqlite3.sqlite_version, "seats": SEATS, "price": PRICE, "code": c, "codes": CODES[:6],
          "like": {k: like(c, k) for k in [c.lower(), "%", "_" * 9, "AAAA-AAAA"]},
          "exercise": measure(bad, "%"), "percent": measure(percent, "_" * 9), "solution": measure(good, "%"), "solution_": measure(good, "_" * 9)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
