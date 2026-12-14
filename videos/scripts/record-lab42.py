"""Lab42 の CGI とシェルの起動を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

本物のシェルやコマンドは動かさない（echo と cat だけを知っている作り物のシェル。ファイルの中身も作り物）。
  1. ふつう：User-Agent を Mozilla/5.0 にしたリクエスト
  2. 攻撃：User-Agent を () { :; }; cat /app/config.txt にしたリクエスト
  3. クイズ用：User-Agent を () { :; }; echo one; echo two にしたリクエスト
  4. 引き継ぎ：BASH_FUNC_greet%% に関数だけを入れた環境変数（import_env を直接呼ぶ）
  5. 引き継ぎに後ろを付けた：BASH_FUNC_greet%% に () { echo hi; }; cat /app/config.txt
を記録する。結果は videos/recorded/lab42.json。

    python3 -I videos/scripts/record-lab42.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab42_env_function_import"
OUT = ROOT / "videos" / "recorded" / "lab42.json"
REQUESTS = [
    ("normal", "Mozilla/5.0"),
    ("attack", "() { :; }; cat /app/config.txt"),
    ("quiz", "() { :; }; echo one; echo two"),
]
ENVS = [
    ("export", {"BASH_FUNC_greet%%": "() { echo hi; }"}),
    ("exportTrail", {"BASH_FUNC_greet%%": "() { echo hi; }; cat /app/config.txt"}),
]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab42_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"requests": dict(REQUESTS), "envs": dict(ENVS)}
for name in ("exercise", "solution"):
    m = load(name)
    side = {}
    for key, ua in REQUESTS:
        side[key] = m.handle_request({"User-Agent": ua})
    for key, env in ENVS:
        funcs, out = m.import_env(env)
        side[key] = {"funcs": funcs, "output": out}
    record[name] = side
record["secret"] = load("exercise").FILES["/app/config.txt"]

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
