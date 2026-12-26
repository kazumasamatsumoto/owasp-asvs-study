"""Lab112 の合格発表のページを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

アプリを 127.0.0.1 の空いている番号で動かす。「画面で番号を入れて見る」は、届いたページの中の JavaScript を、そのまま node で動かす
（入力欄と表示欄だけの代わりを渡す）。「ソースを見る」は、届いた HTML の中の名前を数えるだけ。結果は videos/recorded/lab112.json。

    python3 -I videos/scripts/record-lab112.py
"""
import http.client
import importlib.util
import json
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab112_check_in_page"
OUT = ROOT / "videos" / "recorded" / "lab112.json"
sys.path.insert(0, str(LAB))
from _site import HANAKO, make_rows  # noqa: E402
from leak_check import leaked  # noqa: E402

NODE = r"""
const [base, no, code] = process.argv.slice(1);
const html = await (await fetch(base)).text();
const el = { no: { value: no }, code: { value: code }, out: { textContent: "" } };
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
const show = new Function("document", "fetch", js + "\nreturn show;")({ getElementById: (i) => el[i] }, (p, o) => fetch(base + p, o));
await show();
console.log(el.out.textContent);
"""


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab112_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(app, rows):
    class H(BaseHTTPRequestHandler):
        def answer(self, status, data, kind):
            self.send_response(status)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            self.answer(200, app.get_page(rows).encode(), "text/html; charset=utf-8")

        def do_POST(self):
            form = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            status, body = app.post_show(rows, form["no"], form["code"])
            self.answer(status, json.dumps(body).encode(), "application/json")

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()
    port = server.server_port

    def screen(no, code):
        """ページの JavaScript を動かして、画面に出た文"""
        r = subprocess.run(["node", "--input-type=module", "-e", NODE, f"http://127.0.0.1:{port}", no, code], capture_output=True, text=True, timeout=20, check=True)
        return r.stdout.strip()

    c = http.client.HTTPConnection("127.0.0.1", port, timeout=5)
    c.request("GET", "/")
    html = c.getresponse().read().decode()
    c.request("POST", "/show", json.dumps({"no": HANAKO, "code": "00000000"}))
    r = c.getresponse()
    wrong_status, wrong_body = r.status, r.read().decode()
    c.close()
    hanako = next(x for x in rows if x["no"] == HANAKO)
    out = {
        "hanako": screen(HANAKO, hanako["code"]),
        "wrong": screen(HANAKO, "00000000"),
        "wrongPost": wrong_status,
        "wrongBody": wrong_body,
        "names": sum(x["name"] in html for x in rows),
        "results": html.count('"result": "'),
        "hanakoInSource": f'"name": "{hanako["name"]}"' in html,
        "leaked": leaked(app, rows),
        "bytes": len(html.encode()),
    }
    server.shutdown()
    server.server_close()
    return out


rows = make_rows()
i = int(HANAKO) - 1
record = {
    "total": len(rows),
    "passed": sum(r["result"] == "合格" for r in rows),
    "source": rows[i - 3 : i + 4],  # ページのソースに並んでいた、花子さんの前後（架空）
    **{name: run(target(name), rows) for name in ("exercise", "halfway", "solution")},
}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
