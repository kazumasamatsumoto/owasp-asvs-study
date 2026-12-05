"""Lab31 の小さなブログに、同じフォルダの scanner.py（ZAP と同じ流れの小さなスキャナ）を手元で向けて記録する。

  1. 直す前（exercise）：巡回で見つけた URL、警告の一覧、送ったリクエストの数、画面ごとの回数
  2. 警告の再現：スキャナが送った入力への返事
  3. 手作業：alice が /post?id=2（bob の下書き）と /admin（リンクの無い管理画面）を開く
  4. 直した後（solution）：再スキャンと、同じ手作業
  5. クイズ用：直す前のトップページに /admin へのリンクを 1 本足して、もう一度スキャンする
記事・名前はすべて作り物。よそのサイトには何も送らない。結果は videos/recorded/lab31.json。

    python3 -I videos/scripts/record-lab31.py
"""
import importlib.util
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab31_auto_scanner"
OUT = ROOT / "videos" / "recorded" / "lab31.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab31_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


scanner = load("scanner")
ex, so = load("exercise"), load("solution")
CASES = {  # (名前, 画面, パラメータ)
    "search": ("/search", {"q": "<i>zap</i>"}),
    "sql": ("/post", {"id": "'"}),
    "draft": ("/post", {"id": "2"}),
    "admin": ("/admin", {}),
}


def run(M):
    app = M.App()
    result = scanner.scan(app)
    log = Counter(app.access_log)
    result["log"] = {p: log.get(p, 0) for p in ["/", "/search", "/post", "/admin"]}
    result["replies"] = {k: list(M.App().handle(scanner.USER, p, q)) for k, (p, q) in CASES.items()}
    return result


class Linked(ex.App):  # クイズ用：トップページにだけ /admin へのリンクを足す
    def handle(self, user, path, params):
        status, headers, body = super().handle(user, path, params)
        return (status, headers, body + ' <a href="/admin">管理</a>') if path == "/" else (status, headers, body)


class LinkedLab:
    App = Linked


record = {"user": scanner.USER, "exercise": run(ex), "solution": run(so), "linked": run(LinkedLab)}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
