"""Lab107 の「オークションのログイン」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

サイトを 127.0.0.1 の空いている番号で動かし、ログインと入札を POST で送る。返事の番号と、オークションの結果を残す。
サイトも人も架空のもの。通信は 127.0.0.1 の中だけ。どこからつないだかは、手元では全部 127.0.0.1 になるので、
この記録だけの X-Lab-Addr ヘッダで渡す（例の IP アドレスは、説明用に決められた範囲のもの）。結果は videos/recorded/lab107.json。

    python3 -I videos/scripts/record-lab107.py
"""
import http.client
import importlib.util
import json
import sys
import threading
from datetime import date, timedelta
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab107_locked_out"
OUT = ROOT / "videos" / "recorded" / "lab107.json"
sys.path.insert(0, str(LAB))
from _site import BIDDERS, END, LOCK_SECONDS, MAX_FAILURES, Site, post_bid, post_login  # noqa: E402

HOME, TARO = "198.51.100.10", "203.0.113.7"
PW = "hanako0815"


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab107_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class World:
    """1 つのサイトを HTTP で動かし、ブラウザの代わりに送る"""

    def __init__(self, name):
        app, site = target(name), Site()
        self.site = site

        class H(BaseHTTPRequestHandler):
            def do_POST(self):
                form = {k: v[0] for k, v in parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode()).items()}
                jar = SimpleCookie(self.headers.get("Cookie", ""))
                get = lambda k: jar[k].value if k in jar else None  # noqa: E731
                cookies = {}
                if self.path == "/login":
                    status, sid, mark = post_login(app, site, form["user"], form["password"], get("device"), self.headers["X-Lab-Addr"])
                    cookies = {"sid": sid, "device": mark} if status == 200 else {}
                else:
                    status = post_bid(site, get("sid"), int(form["yen"]))
                self.send_response(status)
                for k, v in cookies.items():
                    self.send_header("Set-Cookie", f"{k}={v}; Path=/; HttpOnly")
                self.send_header("Content-Length", "0")
                self.end_headers()

            def log_message(self, *a):
                pass

        self.server = HTTPServer(("127.0.0.1", 0), H)
        threading.Thread(target=self.server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()

    def post(self, path, form, cookies, addr):
        c = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        c.request("POST", path, urlencode(form), {"Cookie": "; ".join(f"{k}={v}" for k, v in cookies.items()), "X-Lab-Addr": addr})
        r = c.getresponse()
        r.read()
        for h in r.headers.get_all("Set-Cookie", []):
            k, v = h.split(";")[0].split("=", 1)
            cookies[k] = v
        c.close()
        return r.status

    def login(self, user, password, cookies, addr):
        return self.post("/login", {"user": user, "password": password}, cookies, addr)

    def clock(self):
        t = self.site.now
        return f"{t // 3600}:{t % 3600 // 60:02}:{t % 60:02}"


def auction(name):
    """花子さんが一番高いまま迎えた、終わりぎわの 3 分"""
    w, log = World(name), []
    phone, taro = {}, {}
    w.login("hanako", PW, phone, HOME)  # 前の日に、いつものスマホでログインしていた
    phone.pop("sid")  # 今日は、ログインし直すところから

    def step(at, who, what, status):
        log.append({"at": at, "who": who, "what": what, "status": status, "price": w.site.price, "top": w.site.top})

    w.site.now = END - 120
    for i in range(1, MAX_FAILURES + 1):
        step(w.clock(), "taro", f"hanako / wrong{i}", w.login("hanako", f"wrong{i}", {}, TARO))
        w.site.now += 4
    w.login("taro", w.site.passwords["taro"], taro, TARO)
    step(w.clock(), "taro", "bid 30500", w.post("/bid", {"yen": 30_500}, taro, TARO))
    w.site.now = END - 60
    step(w.clock(), "hanako", "login", w.login("hanako", PW, phone, HOME))
    w.site.now += 15
    step(w.clock(), "hanako", "bid 31000", w.post("/bid", {"yen": 31_000}, phone, HOME))
    w.site.now = END
    w.server.shutdown()
    return {"log": log, "winner": w.site.top, "price": w.site.price}


def everyone(name):
    """入札した 12 人の名前で 5 回ずつ間違えたあと、本人がいつものスマホで入れるか"""
    w = World(name)
    phones = {n: {} for n in BIDDERS}
    for i, n in enumerate(BIDDERS):
        w.login(n, w.site.passwords[n], phones[n], f"198.51.100.{10 + i}")
    sent = 0
    for n in BIDDERS:
        for i in range(MAX_FAILURES):
            w.login(n, f"wrong{i}", {}, TARO)
            sent += 1
    got = {n: w.login(n, w.site.passwords[n], phones[n], f"198.51.100.{10 + i}") for i, n in enumerate(BIDDERS)}
    w.server.shutdown()
    return {"sent": sent, "status": got, "out": sum(s == 429 for s in got.values())}


def guess(name):
    """名前と誕生日（366 通り）を、IP アドレスを 5 回ごとに変えながら試す"""
    w = World(name)
    checked, hit, addrs = 0, None, set()
    for i in range(366):
        word = "hanako" + (date(2024, 1, 1) + timedelta(days=i)).strftime("%m%d")
        addr = f"203.0.113.{1 + i // MAX_FAILURES}"
        addrs.add(addr)
        s = w.login("hanako", word, {}, addr)
        checked += s != 429
        if s == 200:
            hit = word
            break
    w.server.shutdown()
    return {"checked": checked, "sent": i + 1, "addrs": len(addrs), "hit": hit}


record = {"max": MAX_FAILURES, "lockMinutes": LOCK_SECONDS // 60, "bidders": BIDDERS}
for name in ("exercise", "halfway", "solution"):
    record[name] = {"auction": auction(name), "everyone": everyone(name), "guess": guess(name)}
    print(name, *record[name]["auction"]["log"], {k: v for k, v in record[name]["auction"].items() if k != "log"}, record[name]["everyone"], record[name]["guess"], sep="\n  ")
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
