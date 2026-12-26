"""Lab111 の社員の掲示板の登録を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

アプリを 127.0.0.1 の空いている番号で動かし、画面の代わりに HTTP で送る。返事の番号・確認の番号が届いた人・見えた連絡先の数を残す。
メールは 1 通も送らない（_site.py が箱に入れるだけ）。会社も人もドメインも架空のもの。結果は videos/recorded/lab111.json。

    python3 -I videos/scripts/record-lab111.py
"""
import http.client
import importlib.util
import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab111_half_read"
OUT = ROOT / "videos" / "recorded" / "lab111.json"
sys.path.insert(0, str(LAB))
from _site import STAFF, Site, get_contacts, post_confirm, post_signup  # noqa: E402
from bad_samples import BAD, passed  # noqa: E402

HANAKO = "hanako@staff.yuki-onsen.example"
OTHER = "taro@taro-mail.example"
LIE = "taro@staff.yuki-onsen.example"
ADD = "taro@staff.yuki-onsen.example.taro-mail.example"
DASH = "taro@staff-yuki-onsen.example"


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab111_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def join(app, mail, who):
    """who が、mail で登録し、自分の箱に届いた番号を入れて、連絡先を開く"""
    site = Site()

    class H(BaseHTTPRequestHandler):
        def do_POST(self):
            form = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            if self.path == "/signup":
                status, body = post_signup(app, site, form["mail"]), None
            elif self.path == "/confirm":
                status, body = post_confirm(site, form["mail"], form["code"])
            else:
                status, body = get_contacts(site, form["sid"])
            data = json.dumps(body).encode()
            self.send_response(status)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()

    def post(path, form):
        c = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
        c.request("POST", path, json.dumps(form))
        r = c.getresponse()
        out = r.status, json.loads(r.read())
        c.close()
        return out

    signup = post("/signup", {"mail": mail})[0]
    to = next((o for o, box in site.boxes.items() if box), None)
    confirm = sid = None
    if to == who:
        confirm, sid = post("/confirm", {"mail": mail, "code": site.boxes[who][-1][1]})
    seen = post("/contacts", {"sid": sid})[1]
    server.shutdown()
    server.server_close()
    return {"mail": mail, "signup": signup, "to": to, "confirm": confirm, "seen": len(seen)}


record = {"staff": STAFF, "bad": BAD}
for name in ("exercise", "halfway", "solution"):
    app = target(name)
    record[name] = {
        "hanako": join(app, HANAKO, "ホテル"),
        "other": join(app, OTHER, "太郎"),
        "lie": join(app, LIE, "太郎"),
        "add": join(app, ADD, "太郎"),
        "dash": join(app, DASH, "太郎"),
        "passed": passed(app),
    }
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
