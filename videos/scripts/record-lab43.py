"""Lab43 の小さな会員サイトに、同じフォルダの check.py（ZAP の受け身の検査と同じ考え方の小さな検査）を手元で当てて記録する。

  1. 直す前（exercise）：5 ページをふつうに開き、ヘッダ・Cookie・エラー表示を見る
  2. 直した後（solution）：同じ検査
  3. クイズ用：直した後のサイトに、新しいページ /help を 1 つ足して、もう一度検査する
攻撃の入力は送らない。よそには何も送らない（ネットにもつながない）。結果は videos/recorded/lab43.json。

    python3 -I videos/scripts/record-lab43.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab43_common_findings"
OUT = ROOT / "videos" / "recorded" / "lab43.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab43_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


check = load("check")


def run(name):
    M = load(name)
    shots = {url: M.handle(*split(url)) for url in ("/login", "/item?id=abc")}
    return {"scan": check.scan(M), "responses": {u: {"status": s, "headers": h, "body": b} for u, (s, h, b) in shots.items()}}


def split(url):
    path, _, query = url.partition("?")
    return path, dict(p.split("=") for p in query.split("&") if p)


quiz_app = load("solution")
orig = quiz_app.page
quiz_app.page = lambda path, params: (200, "<h1>ヘルプ</h1>", None) if path == "/help" else orig(path, params)
record = {
    "pages": check.PAGES,
    "exercise": run("exercise"),
    "solution": run("solution"),
    "quiz": {"page": "/help", "scan": check.scan(quiz_app, check.PAGES + ["/help"]), "response": dict(zip(("status", "headers", "body"), quiz_app.handle("/help", {})))},
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
