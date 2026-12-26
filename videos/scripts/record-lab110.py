"""Lab110 の商品券アプリのログインを、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

アプリを 127.0.0.1 の空いている番号で動かし、画面の代わりに POST を送る。返事の番号・使えた商品券の額・送ったことになった SMS の数を残す。
SMS は 1 通も送らない（_site.py が記録するだけ）。お店も人も電話番号も架空のもの。結果は videos/recorded/lab110.json。

    python3 -I videos/scripts/record-lab110.py
"""
import http.client
import importlib.util
import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab110_test_code"
OUT = ROOT / "videos" / "recorded" / "lab110.json"
sys.path.insert(0, str(LAB))
from _site import HANAKO, PHONES, Site, post_code, post_login, post_pay  # noqa: E402
from release_check import CODES, opened  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab110_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class Phone:
    """1 台のスマホ。site を動かしているサーバーに、POST を送る"""

    def __init__(self, app, site):
        class H(BaseHTTPRequestHandler):
            protocol_version = "HTTP/1.1"

            def do_POST(self):
                form = {k: v[0] for k, v in parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode()).items()}
                body = None
                if self.path == "/code":
                    status = post_code(site, form["phone"])
                elif self.path == "/login":
                    status, body = post_login(app, site, form["phone"], form["code"])
                else:
                    status, body = post_pay(site, self.headers.get("Cookie", "").removeprefix("sid="), int(form["yen"]))
                data = json.dumps(body).encode()
                self.send_response(status)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)

            def log_message(self, *a):
                pass

        self.server = HTTPServer(("127.0.0.1", 0), H)
        threading.Thread(target=self.server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()
        self.c = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)

    def post(self, path, form, sid=None):
        self.c.request("POST", path, urlencode(form), {"Content-Type": "application/x-www-form-urlencoded", **({"Cookie": f"sid={sid}"} if sid else {})})
        r = self.c.getresponse()
        return r.status, json.loads(r.read())

    def close(self):
        self.c.close()
        self.server.shutdown()


record = {"people": len(PHONES), "hanako": HANAKO, "env": Site().env, "codes": CODES}
for name in ("exercise", "halfway", "solution"):
    app = target(name)
    out = record[name] = {}

    # 1. 太郎さんが、花子さんの電話番号で、思いつく番号を入れてみる。入れたら、商品券を全部使う
    site = Site()
    ph = Phone(app, site)
    out["tries"], sid = [], None
    before = site.yen[HANAKO]
    for code in ("123456", "111111", "000000"):
        status, sid = ph.post("/login", {"phone": HANAKO, "code": code})
        out["tries"].append({"code": code, "status": status})
    pay, left = ph.post("/pay", {"yen": before}, sid)
    out["pay"] = {"status": pay, "before": before, "after": site.yen[HANAKO], "sms": len(site.outbox)}

    # 2. 名簿の 50 人に、同じ番号を 1 回ずつ
    ph.close()
    site = Site()
    ph = Phone(app, site)
    got = [p for p in PHONES if ph.post("/login", {"phone": p, "code": "000000"})[0] == 200]
    out["all"] = {"in": len(got), "yen": sum(site.yen[p] for p in got), "sms": len(site.outbox)}
    ph.close()

    # 3. 花子さん本人が、SMS で届いた番号で入る。同じ番号の 2 回目は断られる
    site = Site()
    ph = Phone(app, site)
    ph.post("/code", {"phone": HANAKO})
    code = site.outbox[-1][1]
    out["owner"] = [ph.post("/login", {"phone": HANAKO, "code": code})[0] for _ in range(2)]
    ph.close()

    # 4. 出す前の点検
    out["check"] = opened(app, Site(), HANAKO)

# 自動テストは、送ったことにした SMS を読んで入る
sol, site = target("solution"), Site(env="test")
post_code(site, HANAKO)
record["tester"] = post_login(sol, site, HANAKO, sol.code_for_test(site, HANAKO))[0]
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
