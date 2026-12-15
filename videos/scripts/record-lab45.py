"""Lab45 の絵を、直す前（exercise.py・ECB）と直した後（solution.py・GCM）で暗号化して記録する。

  1. ecb    … 直す前の暗号文。1 マス（16 バイト）ごとの先頭 3 バイトを、そのまま色にする。何種類あるかも数える
  2. forge  … 鍵を使わずに、1 で手に入れた 2 種類の暗号文を並べ替えて「1111」の絵にし、unseal に渡す
  3. ecb256 … 鍵を 256 ビットにして、1 と同じことをする
  4. gcm    … 直した後の暗号文（2 回）と、書き換えたときの返事
動かすのは、このプロセスの中だけ。番号と鍵は作り物。結果は videos/recorded/lab45.json。

    python3 -I videos/scripts/record-lab45.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab45_weak_crypto"
OUT = ROOT / "videos" / "recorded" / "lab45.json"
sys.path.insert(0, str(LAB))
import picture  # noqa: E402
from mini_aes import blocks  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab45_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def show(body):
    got = blocks(body)
    return {"cells": ["#" + b[:3].hex() for b in got], "kinds": len(set(got)), "first": got[0].hex(), "ink": got[picture.cells("7294").index(True)].hex()}


def attempt(fn):
    try:
        data = fn()
    except ValueError as e:
        return {"ok": False, "error": str(e)}
    return {"ok": True, "cells": ["#" + b[:3].hex() for b in blocks(data)]}


KEY, KEY256 = bytes(range(16)), bytes(range(32))
ex, so = load("exercise"), load("solution")
pic = picture.draw("7294")

sealed = ex.seal(KEY, pic)
# ここからは鍵を使わない：左上の端のマスは「白」、もう 1 種類が「黒」だと見当が付く
white = blocks(sealed)[0]
black = next(b for b in blocks(sealed) if b != white)
forged = b"".join(black if on else white for on in picture.cells("1111"))

g1, g2 = so.seal(KEY, pic), so.seal(KEY, pic)
body = g1[12:-16]
gw, gb = blocks(body)[0], blocks(body)[picture.cells("7294").index(True)]
gforged = g1[:12] + b"".join(gb if on else gw for on in picture.cells("1111")) + g1[-16:]
flip = g1[:100] + bytes([g1[100] ^ 1]) + g1[101:]

record = {
    "width": picture.WIDTH, "height": picture.HEIGHT, "total": len(blocks(pic)),
    "plain": show(pic),
    "ecb": show(sealed),
    "ecbSameTwice": ex.seal(KEY, pic) == sealed,
    "forge": attempt(lambda: ex.unseal(KEY, forged)),
    "ecb256": show(ex.seal(KEY256, pic)),
    "gcm": show(body),
    "gcm2": show(g2[12:-16]),
    "gcmNormal": attempt(lambda: so.unseal(KEY, g1)),
    "gcmForge": attempt(lambda: so.unseal(KEY, gforged)),
    "gcmFlip": attempt(lambda: so.unseal(KEY, flip)),
}
assert record["gcmNormal"]["cells"] == record["plain"]["cells"]
assert ex.unseal(KEY, forged) == picture.draw("1111")
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print({k: {a: b for a, b in v.items() if a != "cells"} if isinstance(v, dict) else v for k, v in record.items()})
