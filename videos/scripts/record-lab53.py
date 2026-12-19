"""Lab53 のログアウトとログインの確認を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  before  … ログインしてすぐ、sid で入れるか
  logout  … ログアウトで返すヘッダ
  after   … ログアウトの 1 分後に、控えておいた同じ sid を送ったとき
  idle    … ログアウトせずに 3 日たってから、同じ sid を送ったとき
  quiz    … 20 分ごとに操作を続けて、ログインから 9 時間たったとき
ログインは手元のメモリの中の架空の利用者にだけ行う（通信はしない）。sid は毎回変わるので、記録では先頭 8 文字だけ残す。
結果は videos/recorded/lab53.json。

    python3 -I videos/scripts/record-lab53.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab53_session_expiration"
OUT = ROOT / "videos" / "recorded" / "lab53.json"
sys.path.insert(0, str(LAB))
from _site import Store  # noqa: E402

MIN = 60
DAY = 24 * 60 * MIN


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab53_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "solution"):
    m = load(name)
    r = {}
    store = Store()
    sid = store.login("山田 花子", now=0)
    r["sid"] = sid[:8] + "…"
    r["before"] = {"at": "ログインの 1 分後", "user": m.current_user(store, sid, now=1 * MIN)}
    r["logout"] = m.logout(store, sid)
    r["serverKept"] = sid in store.sessions
    r["after"] = {"at": "ログアウトの 1 分後", "user": m.current_user(store, sid, now=2 * MIN)}

    store = Store()
    sid = store.login("山田 花子", now=0)
    r["idle"] = {"at": "3 日後", "sid": sid[:8] + "…", "user": m.current_user(store, sid, now=3 * DAY)}

    store = Store()
    sid = store.login("山田 花子", now=0)
    log = []
    for t in range(20 * MIN, 9 * 60 * MIN + 1, 20 * MIN):
        log.append({"min": t // MIN, "user": m.current_user(store, sid, now=t)})
    r["quiz"] = {"at": "20 分ごとに操作して 9 時間", "firstNone": next((x["min"] for x in log if x["user"] is None), None), "last": log[-1]["user"]}
    record[name] = r
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(OUT.read_text())
