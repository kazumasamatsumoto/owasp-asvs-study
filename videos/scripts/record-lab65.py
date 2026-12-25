"""Lab65 のログインを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  hanako … 正しいパスワード     wrong  … 店長の名前と、でたらめなパスワード
  semi   … 名前に ; を混ぜた（シェルを使っていないので、別のコマンドは動かない）
  attack … 名前に -ftencho、パスワードはなし
  dashes … 直した後の書き方のうち、-- だけを使って係に渡した場合（検査をすり抜けたとしても、の確認）
  quote  … shlex.quote("-ftencho") の結果（クイズの答え）
ログインの係は手元のまね（labs/lab65_argument_injection/_login.py）。通信はしない。結果は videos/recorded/lab65.json。

    python3 -I videos/scripts/record-lab65.py
"""
import importlib.util
import json
import shlex
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab65_argument_injection"
OUT = ROOT / "videos" / "recorded" / "lab65.json"
CASES = {
    "hanako": ("hanako", "sakura-2031"),
    "wrong": ("tencho", "xxxx"),
    "semi": ("tencho; id", ""),
    "attack": ("-ftencho", ""),
}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab65_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for target in ("exercise", "solution"):
    mod = load(target)
    record[target] = {k: {"name": n, "password": p, "result": mod.sign_in(n, p)} for k, (n, p) in CASES.items()}
r = subprocess.run([*mod.LOGIN, "--", "-ftencho"], input="", capture_output=True, text=True)
record["dashes"] = {"args": ["--", "-ftencho"], "result": r.stdout.strip()}
quoted = shlex.quote("-ftencho")
record["quote"] = {"before": "-ftencho", "after": quoted, "result": load("exercise").sign_in(quoted, "")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
