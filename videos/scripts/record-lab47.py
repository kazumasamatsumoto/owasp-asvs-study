"""Lab47 のログ受け取りを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … ふつうのログ 2,000 行を gzip で縮めて渡す
  bomb   … 「a」を 1 億個並べた 100 MB を gzip で縮めて渡す
  raw    … 縮めていない 100 MB をそのまま渡す（受け取る大きさの上限に掛かる）
  quiz   … gzip の末尾 4 バイト（元の大きさ）を見て断るコードに、正直な爆弾と、末尾を 500 に書き換えた爆弾を渡す
peak は、呼び出しの間に Python が新しく確保したメモリの最大（tracemalloc）。
動かすのは、このプロセスのメモリの中だけ。結果は videos/recorded/lab47.json。

    python3 -I videos/scripts/record-lab47.py
"""
import gzip
import importlib.util
import json
import struct
import tracemalloc
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab47_compression_bomb"
OUT = ROOT / "videos" / "recorded" / "lab47.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab47_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(func, body):
    tracemalloc.start()
    reply = func(body)
    peak = tracemalloc.get_traced_memory()[1]
    tracemalloc.stop()
    return {"sent": len(body), "reply": reply, "peak": peak}


ex, so = load("exercise"), load("solution")


def check_declared(body):
    """クイズのコード：末尾に書いてある「元の大きさ」が上限を超えていたら断る。"""
    if int.from_bytes(body[-4:], "little") > so.MAX_TEXT:
        return {"status": 413, "error": "広げると大きすぎる"}
    return ex.receive_log(body)


log = b"".join(b"2026-12-19 19:%02d:%02d GET /items/%d 200\n" % (i // 60 % 60, i % 60, i * 7919 % 10007) for i in range(2000))
raw = b"a" * 100_000_000
bodies = {"normal": gzip.compress(log, mtime=0), "bomb": gzip.compress(raw, mtime=0), "raw": raw}
liar = bodies["bomb"][:-4] + struct.pack("<I", 500)

record = {
    "max_body": ex.MAX_BODY,
    "max_text": so.MAX_TEXT,
    "original": {"normal": len(log), "bomb": len(raw)},
    "exercise": {k: run(ex.receive_log, b) for k, b in bodies.items()},
    "solution": {k: run(so.receive_log, b) for k, b in bodies.items()},
    "quiz": {"honest": run(check_declared, bodies["bomb"]), "liar": run(check_declared, liar), "fixed_liar": run(so.receive_log, liar)},
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
