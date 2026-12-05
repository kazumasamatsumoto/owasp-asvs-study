"""Lab35 の設定画面を、直す前（exercise.py）と直した後（solution.py）で、ブラウザのまね（browser.py）を通して動かして記録する。

  1. 設定画面の返事のヘッダ
  2. 攻撃：alice が、よそのサイト（https://prize.example）の罠のページで「景品を受け取る」を押す
  3. クイズ用：直した後の設定画面を、自分のサイト（https://notes.example）のページの枠に入れた場合
を記録する。動かすのは、このプロセスの中のオブジェクトだけ。名前・サイトは作り物。結果は videos/recorded/lab35.json。

    python3 -I videos/scripts/record-lab35.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab35_clickjacking"
OUT = ROOT / "videos" / "recorded" / "lab35.json"
TRAP = "https://prize.example"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab35_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


B = load("browser")
record = {"trap": TRAP}
for name in ("exercise", "solution"):
    m = load(name)
    app = m.App()
    page = app.settings_page("alice")
    r = {"origin": app.ORIGIN, "headers": page["headers"], "button": page["buttons"][0]}
    r["attack"] = B.visit_trap(app, "alice", TRAP)
    r["sameSite"] = B.visit_trap(m.App(), "alice", app.ORIGIN)  # クイズ用：自分のサイトの中のページの枠
    record[name] = r

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
