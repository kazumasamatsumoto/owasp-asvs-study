"""Lab105 の「部屋のドアを開ける」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

受付のサーバーを 127.0.0.1 の空いている番号で動かし、205 号室の太郎さんとして POST を送る。
返事の番号、受付が読んだ値、鍵の機械が開けた部屋、受付の記録を残す。最後に、同じ文字の読み方の違いを Python と Node.js で録る。
ホテルも人も架空のもの。通信は 127.0.0.1 の中だけ。結果は videos/recorded/lab105.json。

    python3 -I videos/scripts/record-lab105.py
"""
import http.client
import importlib.util
import json
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, parse_qsl

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab105_two_rooms"
OUT = ROOT / "videos" / "recorded" / "lab105.json"
sys.path.insert(0, str(LAB))
from _site import ROOMS, Hotel  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab105_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def attempt(name, bodies):
    """bodies を順に送り、1 通ごとの返事と、開いた部屋を返す"""
    hotel = Hotel(target(name))

    class H(BaseHTTPRequestHandler):
        def do_POST(self):
            body = self.rfile.read(int(self.headers["Content-Length"])).decode()
            self.send_response(hotel.handle(self.headers.get("Cookie", "").removeprefix("sid="), body))
            self.send_header("Content-Length", "0")
            self.end_headers()

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()
    out = []
    for body in bodies:
        n = len(hotel.key_machine.opened)
        c = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
        c.request("POST", "/open", body, {"Cookie": "sid=sid-taro", "Content-Type": "application/x-www-form-urlencoded"})
        status = c.getresponse().status
        c.close()
        out.append({"body": body, "status": status, "opened": hotel.key_machine.opened[n:], "log": hotel.log[-1]})
    server.shutdown()
    return out


TWO, SPELL = "room=205&room=308", "room=205&ro%6Fm=308"
record = {"rooms": ROOMS}
for name in ("exercise", "halfway", "solution"):
    own, other, two, spell = attempt(name, ["room=205", "room=308", TWO, SPELL])
    every = attempt(name, [f"room=205&room={r}" for r in ROOMS])
    record[name] = {"own": own, "other": other, "two": two, "spell": spell, "all": [r for e in every for r in e["opened"]]}
    print(name, *record[name].items(), sep="\n  ")

JS = """const q = process.argv[1];
console.log(JSON.stringify({ get: new URLSearchParams(q).get("room"), parse: require("node:querystring").parse(q).room }))"""
node = json.loads(subprocess.run(["node", "-e", JS, TWO], capture_output=True, text=True, check=True).stdout)
record["readers"] = {"get": node["get"], "dict": dict(parse_qsl(TWO))["room"], "parse": node["parse"], "parse_qs": parse_qs(TWO)["room"]}
print(record["readers"])
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
