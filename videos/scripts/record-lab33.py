"""Lab33 のアップロード受付を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

コマンドは偽物（FakeShell。動かされたコマンドを覚えるだけで、本物は動かさない。whoami には tomcat と返す）。
設定値の DB_PASSWORD も作り物。
  1. ふつう：Content-Type が multipart/form-data; boundary=x
  2. 形式違い：text/plain
  3. 攻撃：%{run(whoami)}
  4. 秘密を出す：%{env.DB_PASSWORD}
  5. クイズ用：text/%{env.DB_PASSWORD}
を記録する。結果は videos/recorded/lab33.json。

    python3 -I videos/scripts/record-lab33.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab33_header_expression"
OUT = ROOT / "videos" / "recorded" / "lab33.json"
ENV = {"DB_PASSWORD": "fake-db-pass"}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab33_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class FakeShell:
    def __init__(self):
        self.ran = []

    def run(self, cmd: str) -> str:
        self.ran.append(cmd)
        return {"whoami": "tomcat"}.get(cmd, "done")


CASES = [
    ("normal", "multipart/form-data; boundary=x"),
    ("wrong", "text/plain"),
    ("attack", "%{run(whoami)}"),
    ("leak", "%{env.DB_PASSWORD}"),
    ("quiz", "text/%{env.DB_PASSWORD}"),
]

record = {"env": ENV, "cases": {k: ct for k, ct in CASES}}
for name in ("exercise", "solution"):
    m = load(name)
    side = {}
    for key, ct in CASES:
        shell = FakeShell()
        server = m.Server(ENV, shell.run)
        side[key] = {"response": m.upload(server, ct), "ran": shell.ran}
    record[name] = side

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
