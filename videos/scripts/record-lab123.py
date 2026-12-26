"""Lab123 の手紙アプリを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部メモリの中だけ。人も手紙も架空のもの。結果は videos/recorded/lab123.json。

    python3 -I videos/scripts/record-lab123.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab123_opened_early"
OUT = ROOT / "videos" / "recorded" / "lab123.json"
sys.path.insert(0, str(LAB))
from _capsule import HANAKO, NONCE_LEN, TARO, body, deliver, letters, open_in_2032, peek, xor  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab123_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def play(app):
    key, box = deliver(app)
    rows = [{"n": n, "name": name, "day": day, "nonce": box[n][:NONCE_LEN].hex(), "body": body(box[n]).hex()[:48],
             "read": n != 7 and peek(TARO, box[7], box[n]) == text, "text": peek(TARO, box[7], box[n]) if n != 7 else None}
            for n, name, day, text in letters()]
    return {"rows": rows, "read": sum(r["read"] for r in rows), "nonces": len({r["nonce"] for r in rows}),
            "taro": body(box[7]).hex()[:48], "hanako": body(box[12]).hex()[:48], "mask": xor(TARO.encode(), body(box[7])).hex()[:48],
            "opensIn2032": sum(open_in_2032(key, box[n]) == t for n, _, _, t in letters())}


record = {"taroText": TARO, "hanakoText": HANAKO, **{n: play(target(n)) for n in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for k in ("exercise", "halfway", "solution"):
    r = record[k]
    print(k, "読めた", r["read"], "nonce の種類", r["nonces"], "2032", r["opensIn2032"], r["taro"][:30], r["hanako"][:30], r["rows"][11]["text"])
