"""Lab117 のチケット売り場を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

サーバーは手元（127.0.0.1）だけ。お店も人も架空のもの。
結果は videos/recorded/lab117.json。

    python3 -I videos/scripts/record-lab117.py
"""
import base64
import importlib.util
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab117_answer_in_name"
OUT = ROOT / "videos" / "recorded" / "lab117.json"
sys.path.insert(0, str(LAB))
from _shop import PER_ORDER, SEATS, start  # noqa: E402
from answer_check import leaks  # noqa: E402
from client import buy, open_page  # noqa: E402

TRIES = SEATS // PER_ORDER


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab117_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def shop(mod, play):
    server = start(mod)
    try:
        return play(server)
    finally:
        server.shutdown()
        server.server_close()


def seats(server, who):
    return PER_ORDER * sum(m.startswith(who) for m in server.sold)


def copy_name(server):
    """花子さんが絵を読んでいる間に、太郎さんのプログラムが、絵の名前を写して買い続ける"""
    hanako, received, image = open_page(server)
    word = server.answers[hanako]
    first, began = [], time.perf_counter()
    for n in range(TRIES):
        name, got, _ = open_page(server)
        status, message = buy(server, name, name, f"taro+{n + 1}@example.com")
        if n < 4:
            first.append({"src": got["絵のURL"], "answer": name, "status": status, "message": message})
    seconds = round(time.perf_counter() - began, 2)
    status, message = buy(server, hanako, word, "hanako@example.com")
    return {"html": received["ページ"], "src": received["絵のURL"], "word": word, "image": "data:image/png;base64," + base64.b64encode(image).decode(),
            "leaks": leaks(received, word), "first": first, "tries": TRIES, "seconds": seconds,
            "taro": seats(server, "taro"), "hanako": {"status": status, "message": message, "seats": seats(server, "hanako")}}


def reuse(server):
    """太郎さんが 1 回だけ絵を読んで、同じ名前と答えを送り続ける"""
    name, _, image = open_page(server)
    word = server.answers[name]
    results = [buy(server, name, word, f"taro+{n + 1}@example.com") for n in range(TRIES)]
    return {"name": name, "word": word, "image": "data:image/png;base64," + base64.b64encode(image).decode(), "read": 1, "tries": TRIES,
            "first": [{"status": s, "message": m} for s, m in results[:3]], "taro": seats(server, "taro")}


record = {"seats": SEATS, "perOrder": PER_ORDER}
for which in ("exercise", "halfway", "solution"):
    mod = target(which)
    record[which] = {"copy": shop(mod, copy_name), "reuse": shop(mod, reuse)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for which in ("exercise", "halfway", "solution"):
    for k in ("copy", "reuse"):
        print(which, k, {a: b for a, b in record[which][k].items() if a not in ("image", "html")})
print(record["exercise"]["copy"]["html"])
