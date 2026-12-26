"""Lab104 の「予約を全部取り消す」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

サイトを 127.0.0.1 の空いている番号で動かし、ログインしていない人として POST を 1 通送る。
返事（番号・行き先・次に開いた画面）、予約の数、cancel_all の中で実際に通った行の番号（sys.settrace）を残す。
お店も人も架空のもの。通信は 127.0.0.1 の中だけ。結果は videos/recorded/lab104.json。

    python3 -I videos/scripts/record-lab104.py
"""
import http.client
import importlib.util
import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab104_keeps_going"
OUT = ROOT / "videos" / "recorded" / "lab104.json"
sys.path.insert(0, str(LAB))
from _site import OWNER_SID, Salon  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab104_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def attempt(name, cookie):
    salon, lines = Salon(target(name)), []

    def trace(frame, event, arg):
        if frame.f_code.co_name != "cancel_all":
            return None
        if event == "line":
            lines.append(frame.f_lineno)
        return trace

    class H(BaseHTTPRequestHandler):
        def _do(self):
            sys.settrace(trace)
            r = salon.handle(self.command, self.path, self.headers.get("Cookie", ""))
            sys.settrace(None)
            raw = r.body.encode()
            self.send_response(r.status)
            for k, v in {**r.headers, "Content-Type": "text/plain; charset=utf-8", "Content-Length": str(len(raw))}.items():
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(raw)

        do_GET = do_POST = _do

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    def ask(method, path):
        c = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
        c.request(method, path, headers={"Cookie": cookie} if cookie else {})
        r = c.getresponse()
        got = r.status, r.getheader("Location"), r.read().decode()
        c.close()
        return got

    before = [dict(b) for b in salon.bookings]
    status, location, body = ask("POST", "/admin/cancel-all")
    log = list(salon.log)
    screen = ask("GET", location)[2] if location else body
    server.shutdown()
    return {"status": status, "location": location, "body": body, "screen": screen, "before": len(before), "after": len(salon.bookings), "lines": lines, "log": log, "bookings": before}


record = {}
for name in ("exercise", "halfway", "solution"):
    record[name] = {"stranger": attempt(name, ""), "owner": attempt(name, f"sid={OWNER_SID}")}
    for who, r in record[name].items():
        print(name, who, {k: v for k, v in r.items() if k != "bookings"})
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
