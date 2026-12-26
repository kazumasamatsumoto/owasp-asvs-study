"""Lab115 の「お金を送る」ページを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

サーバーは手元（127.0.0.1）だけ。口座と残高は、この演習で決めた架空のもの。
結果は videos/recorded/lab115.json。

    python3 -I videos/scripts/record-lab115.py
"""
import importlib.util
import json
import sys
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab115_unread_reply"
OUT = ROOT / "videos" / "recorded" / "lab115.json"
sys.path.insert(0, str(LAB))
from _bank import START, open_bank, start, withdraw  # noqa: E402
from unread_check import unread  # noqa: E402

YEN = 1_000_000
TIMES = 100


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab115_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def post(server, source, to, yen):
    data = urlencode({"from": source, "to": to, "yen": yen}).encode()
    try:
        with urlopen(f"http://127.0.0.1:{server.server_port}/send", data) as r:
            return {"status": r.status, "message": json.load(r)["message"]}
    except HTTPError as e:
        with e:
            return {"status": e.code, "message": json.load(e)["message"]}


def look(bank):
    return {name: a.balance for name, a in bank.items()} | {"合計": sum(a.balance for a in bank.values())}


record = {"yen": YEN, "times": TIMES, "start": START, "startTotal": sum(START.values())}
for which in ("exercise", "halfway", "solution"):
    mod = target(which)
    rec = {}
    # 1. 残高 0 円の口座から、もう 1 つの自分の口座へ 100 万円
    bank = open_bank()
    server = start(mod.send, bank)
    rec["attack"] = post(server, "太郎の普通", "太郎の貯金", YEN) | {"after": look(bank)}
    # 2. 増えたお金で、お店に払えるか
    rec["pay"] = post(server, "太郎の貯金", "お店", YEN) | {"after": look(bank)}
    server.shutdown()
    server.server_close()
    # 3. 同じことを 100 回
    bank = open_bank()
    server = start(mod.send, bank)
    sent = [post(server, "太郎の普通", "太郎の貯金", YEN)["status"] for _ in range(TIMES)]
    rec["repeat"] = {"ok": sent.count(200), "after": look(bank)}
    server.shutdown()
    server.server_close()
    # 4. 残高がある、普通の送金
    bank = open_bank()
    bank["太郎の普通"].balance = 5000
    server = start(mod.send, bank)
    rec["normal"] = post(server, "太郎の普通", "お店", 3000) | {"after": look(bank)}
    server.shutdown()
    server.server_close()
    record[which] = rec
# 引き出しの関数は、残高が足りないとき、何と返しているか
record["reply"] = withdraw(open_bank()["太郎の普通"], YEN)
record["halfReply"] = target("halfway").take(open_bank()["太郎の普通"], YEN)
record["halfTruth"] = bool(record["halfReply"])
record["unread"] = {n: unread((LAB / f"{n}.py").read_text("utf-8"), {"withdraw"}) for n in ("exercise", "halfway", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
