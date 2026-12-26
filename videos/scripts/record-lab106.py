"""Lab106 の「匿名アンケートの結果のページ」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

結果のページを 127.0.0.1 の空いている番号で動かし、部署と年代にチェックを入れて GET で開く。返事の番号と、出てきた数字を残す。
会社も人も架空のもの。通信は 127.0.0.1 の中だけ。結果は videos/recorded/lab106.json。

    python3 -I videos/scripts/record-lab106.py
"""
import http.client
import importlib.util
import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab106_anonymous_survey"
OUT = ROOT / "videos" / "recorded" / "lab106.json"
sys.path.insert(0, str(LAB))
from _site import AGES, ANSWERS, DEPTS, ROSTER, handle  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab106_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def serve(name):
    app = target(name)

    class H(BaseHTTPRequestHandler):
        def do_GET(self):
            q = parse_qs(urlsplit(self.path).query)
            status, result = handle(app, q.get("dept", []), q.get("age", []))
            body = json.dumps(result).encode()
            self.send_response(status)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()

    def view(depts, ages):
        c = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
        c.request("GET", "/result?" + urlencode({"dept": depts, "age": ages}, doseq=True))
        r = c.getresponse()
        out = {"depts": depts, "ages": ages, "status": r.status, **(json.loads(r.read()) or {})}
        c.close()
        return out

    return server, view


def yes_count(r):
    return round(r["yes"] * r["people"] / 100)  # 画面に出た割合と人数だけから、「はい」の人数に戻す


record = {"people": len(ANSWERS), "columns": list(ANSWERS[0]._fields), "depts": DEPTS, "ages": AGES}
for name in ("exercise", "halfway", "solution"):
    server, view = serve(name)
    rec = {"all": view(DEPTS, AGES), "dept": view(["経理"], AGES), "one": view(["経理"], ["30代"]), "rest": view(["経理"], [a for a in AGES if a != "30代"])}
    rec["byDept"] = [view([d], AGES) for d in DEPTS]
    rec["byAge"] = [view(DEPTS, [a]) for a in AGES]
    rec["direct"], rec["minus"] = [], []
    for (d, a), who in ROSTER.items():
        r = view([d], [a])
        if r["status"] == 200:
            rec["direct"].append({"dept": d, "age": a, "who": who, "people": r["people"], "yes": r["yes"]})
        whole, rest = view([d], AGES), view([d], [x for x in AGES if x != a])
        if whole["status"] == rest["status"] == 200:
            rec["minus"].append({"who": who, "whole": yes_count(whole), "rest": yes_count(rest), "yes": yes_count(whole) - yes_count(rest)})
    server.shutdown()
    record[name] = rec
    print(name, *rec.items(), sep="\n  ")
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
