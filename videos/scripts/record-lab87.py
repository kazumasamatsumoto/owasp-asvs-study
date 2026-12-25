"""Lab87 の自動更新を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  real … いつもの更新サーバー（本物の 2.1）
  fake … 乗っ取られた更新サーバー（偽物の 2.1。署名は、攻撃者が自分の鍵で付けたもの）
hash は、更新サーバーが教えるハッシュ値と、届いたファイルのハッシュ値（クイズの答え）。
通信はしない。結果は videos/recorded/lab87.json。

    python3 -I videos/scripts/record-lab87.py
"""
import hashlib
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab87_fake_update"
OUT = ROOT / "videos" / "recorded" / "lab87.json"
sys.path.insert(0, str(LAB))
from _update import FAKE, OLD, OLD_SIGN, PC, THIEF_SIGN, Server  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab87_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mod, server):
    pc = PC("2.0")
    result = mod.update("2.0", server, pc)
    return {"result": result, "version": pc.version, "leaked": pc.leaked, "file": json.loads(server.data)}


CASES = {"real": lambda: Server(), "fake": lambda: Server("2.1", FAKE, THIEF_SIGN), "old": lambda: Server("2.1", OLD, OLD_SIGN)}
record = {n: {k: run(load(n), s()) for k, s in CASES.items()} for n in ("exercise", "solution")}
fake = CASES["fake"]()
record["hash"] = {"told": fake.latest()["sha256"], "got": hashlib.sha256(fake.download("")).hexdigest()}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
