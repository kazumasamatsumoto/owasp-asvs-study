"""Lab30 のハートビートを、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

メモリは bytearray（96 バイト。先頭 16 バイトが受け取り用の場所）。セッション・名前・パスワードは作り物。
  1. ふつう：BIRD を送り、長さ 4 と書く
  2. 攻撃：BIRD を送り、長さ 60 と書く
  3. 攻撃：A を送り、長さ 65535 と書く（長さの欄の最大）
  4. クイズ用：HI を送り、長さ 30 と書く
を記録する（返ってきたバイト列と、そのバイト数）。結果は videos/recorded/lab30.json。

    python3 -I videos/scripts/record-lab30.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab30_heartbeat_overread"
OUT = ROOT / "videos" / "recorded" / "lab30.json"
SECRETS = b"session=7f3a9c21;user=sato;pw=fake-pass-42;"
CASES = [
    ("normal", b"BIRD", 4),
    ("leak", b"BIRD", 60),
    ("max", b"A", 65535),
    ("quiz", b"HI", 30),
]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab30_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {
    "secrets": SECRETS.decode(),
    "cases": {k: {"payload": p.decode(), "length": n} for k, p, n in CASES},
}
for name in ("exercise", "solution"):
    m = load(name)
    record["memory"] = m.make_memory(SECRETS).decode()
    side = {}
    for key, payload, length in CASES:
        mem = m.make_memory(SECRETS)
        out = m.heartbeat(mem, payload, length)
        side[key] = {"bytes": len(out), "text": out.decode()}
    record[name] = side

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
