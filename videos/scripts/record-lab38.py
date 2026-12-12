"""Lab38 のアプリを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  1. alice がログイン → 自分の情報を見る → カード番号を登録する。そのときのログの行
  2. 攻撃：ログを読める人のまね（reader.py）が、ログから秘密らしい文字を拾い、拾ったトークンでアプリを使う
  3. クイズ用：alice が名前の欄にパスワードを打ち間違えてログインに失敗したときのログの行
を記録する。動かすのは、このプロセスの中のオブジェクトだけ。名前・パスワード・カード番号は作り物（カード番号はテスト用の番号）。
結果は videos/recorded/lab38.json。

    python3 -I videos/scripts/record-lab38.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab38_log_secrets"
OUT = ROOT / "videos" / "recorded" / "lab38.json"
PASSWORD = "Tulip-2026!"
CARD = "4111 1111 1111 1111"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab38_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


R = load("reader")
record = {"password": PASSWORD, "card": CARD}
for name in ("exercise", "solution"):
    m = load(name)
    app = m.App()
    steps = []
    res = app.handle({"method": "POST", "path": "/login", "headers": {}, "form": {"user": "alice", "password": PASSWORD}})
    token = res["token"]
    steps.append({"what": "ログイン", "status": res["status"]})
    auth = {"Authorization": f"Bearer {token}"}
    res = app.handle({"method": "GET", "path": "/me", "headers": auth, "form": {}})
    steps.append({"what": "自分の情報", "status": res["status"]})
    res = app.handle({"method": "POST", "path": "/card", "headers": auth, "form": {"card_number": CARD}})
    steps.append({"what": "カード番号の登録", "status": res["status"]})

    log = list(app.log)  # 攻撃の前のログ（拾ったトークンで使うと、その行も足される）
    found = R.pick(log)
    attack = {"found": found}
    if "token" in found:
        attack["useToken"] = R.use_token(app, found["token"])
    r = {"token": token, "steps": steps, "log": log, "attack": attack}

    typo = m.App()
    typo.handle({"method": "POST", "path": "/login", "headers": {}, "form": {"user": PASSWORD, "password": ""}})
    r["typoLog"] = typo.log[0]
    record[name] = r

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
