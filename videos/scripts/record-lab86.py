"""Lab86 のトークアプリを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  shop    … いつものお店のリンク
  one     … 1 文字目だけキリル文字のリンク
  all     … 6 文字ぜんぶキリル文字のリンク（クイズの答え）
聞かれたら、花子さんは「いいえ」。通信はしない。結果は videos/recorded/lab86.json。

    python3 -I videos/scripts/record-lab86.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab86_lookalike_link"
OUT = ROOT / "videos" / "recorded" / "lab86.json"
sys.path.insert(0, str(LAB))
from _web import ALL, ONE, SHOP, Browser  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab86_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def press(mod, url):
    web, asked = Browser(), []

    def confirm(name):
        asked.append(name)
        return False
    result = mod.tap(url, confirm, web.visit)
    return {"url": url, "label": mod.label(url), "asked": asked, "result": result, "cards": web.cards}


record = {n: {k: press(load(n), u) for k, u in (("shop", SHOP), ("one", ONE), ("all", ALL))} for n in ("exercise", "solution")}
record["codes"] = {"shop": f"U+{ord('o'):04X}", "one": f"U+{ord(ONE[8]):04X}"}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
