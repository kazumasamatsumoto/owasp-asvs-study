"""Lab41 のアプリを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  1. alice が普通にログインする
  2. 攻撃：名前の欄に「改行」と偽の 1 行（admin がログインできた）を入れて、間違ったパスワードでログインする
  3. そのときのログのファイルの中身と、監査の仕組みのまね（audit.py）が数えた「ログインできた人」
  4. クイズ用：改行のかわりに \r（行の頭に戻る文字）を使ったとき
を記録する。動かすのは、このプロセスの中のオブジェクトだけ。名前・パスワードは作り物。
結果は videos/recorded/lab41.json。

    python3 -I videos/scripts/record-lab41.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab41_log_injection"
OUT = ROOT / "videos" / "recorded" / "lab41.json"
FAKE = "2026-12-16 10:00:02 login ok user=admin"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab41_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


A = load("audit")
record = {"fake": FAKE}
for name in ("exercise", "solution"):
    m = load(name)
    r = {}
    for key, sep in (("lf", "\n"), ("cr", "\r")):
        app = m.App()
        ok1 = app.login("alice", "Tulip-2026!")
        typed = f"mallory{sep}{FAKE}"
        ok2 = app.login(typed, "x")
        r[key] = {
            "typed": typed,
            "results": [ok1, ok2],
            "lines": app.log.splitlines(),
            "events": A.read(app.log),
            "logins": A.logins(app.log),
        }
    record[name] = r

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
