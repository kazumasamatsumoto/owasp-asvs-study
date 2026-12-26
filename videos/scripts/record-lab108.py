"""Lab108 の「福袋のページと共有キャッシュ」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

共有キャッシュつきのお店を 127.0.0.1 の空いている番号で動かし、GET で開く。返事の番号・キャッシュから返ったか（X-Cache）・「買う」ボタンの行き先を残す。
お店も人も架空のもの。通信は 127.0.0.1 の中だけで、ボタンの行き先には、つながない。結果は videos/recorded/lab108.json。

    python3 -I videos/scripts/record-lab108.py
"""
import http.client
import importlib.util
import json
import re
import sys
import threading
from collections import Counter
from html import unescape
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab108_poisoned_cache"
OUT = ROOT / "videos" / "recorded" / "lab108.json"
sys.path.insert(0, str(LAB))
from _site import HOST, KEEP_SECONDS, Cache  # noqa: E402

PATH, PEOPLE = "/fukubukuro", 300
RIGHT = f"https://{HOST}/buy"


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab108_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name, extra):
    """太郎さんが 1 回だけ extra のヘッダで開き、そのあと 10 分の間に 300 人がふつうに開く。10 分たったら、もう 1 人が開く"""
    cache = Cache(target(name))

    class H(BaseHTTPRequestHandler):
        def do_GET(self):
            status, hit, body = cache.get(self.path, self.headers)
            data = body.encode()
            self.send_response(status)
            self.send_header("X-Cache", hit)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()

    def get(headers=None):
        c = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
        c.request("GET", PATH, headers={"Host": HOST} | (headers or {}))
        r = c.getresponse()
        m = re.search(r'href="([^"]*)"', r.read().decode())
        c.close()
        return {"status": r.status, "cache": r.headers["X-Cache"], "url": unescape(m[1]) if m else None}

    taro, people = get(extra), []
    for i in range(PEOPLE):
        cache.now = 1 + i * (KEEP_SECONDS - 2) // PEOPLE
        people.append(get())
    cache.now = KEEP_SECONDS
    later = get()
    server.shutdown()
    urls = Counter(p["url"] for p in people)
    return {"sent": extra, "taro": taro, "first": people[0], "hits": sum(p["cache"] == "HIT" for p in people), "urls": urls, "wrong": sum(n for u, n in urls.items() if u != RIGHT), "later": later}


record = {"host": HOST, "path": PATH, "people": PEOPLE, "minutes": KEEP_SECONDS // 60, "right": RIGHT}
CASES = {"none": {}, "forwarded": {"X-Forwarded-Host": "nise.example"}, "name": {"Host": "nise.example"}, "port": {"Host": f"{HOST}:1"}}
for name in ("exercise", "halfway", "solution"):
    record[name] = {k: run(name, h) for k, h in CASES.items()}
    print(name, *record[name].items(), sep="\n  ")
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
