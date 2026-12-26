"""Lab125 の「公開する貸出記録」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。人も本も電話番号も架空のもの（番号は 090-0 で始まるものだけ、1,000 万通り）。結果は videos/recorded/lab125.json。

    python3 -I videos/scripts/record-lab125.py
"""
import hashlib
import importlib.util
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab125_same_juice"
OUT = ROOT / "videos" / "recorded" / "lab125.json"
sys.path.insert(0, str(LAB))
from _library import HANAKO, loans, look_up, publish  # noqa: E402

TRY = 10**7


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab125_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def try_all(table, algo):
    """ありえる番号を 00000000 から順にハッシュにして、表の印と比べる。見つけた {印: 番号} と、かかった秒数"""
    marks, found, new, start = {m for m, _, _ in table}, {}, getattr(hashlib, algo), time.perf_counter()
    for n in range(TRY):
        h = new(b"0900%07d" % n).hexdigest()
        if h in marks:
            found[h] = f"0900{n:07d}"
    return found, round(time.perf_counter() - start, 1)


def play(name, algo, tool):
    table = publish(target(name), rows)
    typed = subprocess.run(["shasum", "-a", tool], input=HANAKO.encode(), capture_output=True, check=True).stdout.decode().split()[0]
    found, sec = try_all(table, algo)
    right = {(m, phone) for (phone, _, _), (m, _, _) in zip(rows, table)}
    at = next(i for i, r in enumerate(rows) if r[0] == HANAKO)
    return {"people": len(right), "rows": len(table), "sample": table[at - 3:at + 5], "hanakoMark": table[at][0], "typed": typed,
            "books": look_up(table, typed), "recovered": len(set(found.items()) & right), "seconds": sec, "phones": sorted(found.values())[:60]}


rows = loans()
record = {"phone": HANAKO, "tried": TRY, "exercise": play("exercise", "sha256", "256"), "halfway": play("halfway", "sha512", "512"), "solution": play("solution", "sha256", "256")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for k in ("exercise", "halfway", "solution"):
    print(k, {a: b for a, b in record[k].items() if a not in ("phones",)})
