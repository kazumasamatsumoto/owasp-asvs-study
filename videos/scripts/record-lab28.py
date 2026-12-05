"""Lab28 の小さな通販サイトに、診断スクリプト（checks.py）を手元で向けて記録する。

  1. 洗い出し（inventory）：対象と対象外
  2. 検査（assess）と報告書（report）：直す前
  3. アクセスログ：どの画面に何回届いたか（対象外の /checkout には 0 回）
  4. 対象外に送ろうとしたときに止まること
  5. 再診断：直した後（solution）
接続先・パスワードはすべて作り物。よそのサイトには何も送らない。結果は videos/recorded/lab28.json。

    python3 -I videos/scripts/record-lab28.py
"""
import importlib.util
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab28_web_assessment_day"
OUT = ROOT / "videos" / "recorded" / "lab28.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab28_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


checks = load("checks")
ex, so = load("exercise"), load("solution")


def run(App):
    app = App()
    found = checks.assess(app)
    log = Counter(app.access_log)
    return {"report": checks.report(found), "log": {p: log.get(p, 0) for p in App.routes}}


app = ex.App()
try:
    checks.send(app, "/checkout", {})
    refused = None
except PermissionError as e:
    refused = str(e)

samples = {  # 直す前・直した後の、再現の入力への返事
    "exercise": {k: list(ex.App().handle("alice", p, q)) for k, (p, q) in
                 {"search": ("/search", {"q": checks.MARK}), "order": ("/order", {"id": "102"}), "error": ("/order", {"id": "abc"})}.items()},
    "solution": {k: list(so.App().handle("alice", p, q)) for k, (p, q) in
                 {"search": ("/search", {"q": checks.MARK}), "order": ("/order", {"id": "102"}), "error": ("/order", {"id": "abc"})}.items()},
}
record = {"inventory": checks.inventory(ex.App), "exercise": run(ex.App), "solution": run(so.App),
          "refused": refused, "samples": samples, "scope": {"対象外": checks.SCOPE["対象外"], "アカウント": checks.SCOPE["アカウント"]}}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
