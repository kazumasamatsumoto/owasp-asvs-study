"""Lab103 の「予約のページの返事」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  model  … labs/ のまねのブラウザで、18 人がロビーのパソコンを使い、次の人が「戻る」を押していく
  chrome … 同じサイトを 127.0.0.1 で動かし、本物の Chrome（Remotion に付いてくる chrome-headless-shell）で同じことをする。両方が同じ結果でなければ止まる
サイトも人も架空のもの。通信は 127.0.0.1 の中だけ。結果は videos/recorded/lab103.json。

    python3 -I videos/scripts/record-lab103.py
"""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab103_back_button"
OUT = ROOT / "videos" / "recorded" / "lab103.json"
CHROME = ROOT / "videos/node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell"
sys.path.insert(0, str(LAB))
from _site import GUESTS, Site, lobby_day  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab103_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def serve(site):
    class H(BaseHTTPRequestHandler):
        def _do(self):
            form = parse_qs(self.rfile.read(int(self.headers.get("Content-Length") or 0)).decode())
            if self.path == "/favicon.ico":
                return self.send_error(404)
            status, headers, body = site.handle(self.command, self.path, self.headers.get("Cookie", ""), form.get("who", [""])[0])
            raw = body.encode()
            self.send_response(status)
            for k, v in headers.items():
                self.send_header(k, v)
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)

        do_GET = do_POST = _do

        def log_message(self, *a):
            pass

    s = ThreadingHTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


class Chrome:
    """--remote-debugging-pipe（3 番で送り、4 番で受ける）で動かす、いちばん小さい操作役。"""

    def __init__(self, profile):
        r1, self.w = os.pipe()
        self.r, w2 = os.pipe()

        def fds():
            a, b = os.dup(r1), os.dup(w2)
            os.dup2(a, 3)
            os.dup2(b, 4)

        self.p = subprocess.Popen([str(CHROME), "--remote-debugging-pipe", f"--user-data-dir={profile}", "--no-first-run", "about:blank"], preexec_fn=fds, close_fds=False, stderr=subprocess.DEVNULL)
        os.close(r1)
        os.close(w2)
        self.n, self.buf, self.sid = 0, b"", None
        t = next(t for t in self.call("Target.getTargets")["targetInfos"] if t["type"] == "page")
        self.sid = self.call("Target.attachToTarget", targetId=t["targetId"], flatten=True)["sessionId"]
        self.call("Page.enable")

    def call(self, method, **params):
        self.n += 1
        msg = {"id": self.n, "method": method, "params": params}
        if self.sid:
            msg["sessionId"] = self.sid
        os.write(self.w, json.dumps(msg).encode() + b"\0")
        while True:
            while b"\0" not in self.buf:
                chunk = os.read(self.r, 65536)
                if not chunk:
                    raise RuntimeError("Chrome が終わった")
                self.buf += chunk
            one, self.buf = self.buf.split(b"\0", 1)
            got = json.loads(one)
            if got.get("id") == self.n:
                if "error" in got:
                    raise RuntimeError(got["error"])
                return got["result"]

    def js(self, code):
        return self.call("Runtime.evaluate", expression=code, returnByValue=True, userGesture=True)["result"].get("value")

    def settle(self, act):
        """今の画面に印を付けてから動かし、印の無い画面が読み終わるまで待つ。"""
        self.js("window.__old = 1")
        act()
        for _ in range(200):
            time.sleep(0.02)
            try:
                if self.js("!window.__old && document.readyState === 'complete' && !!document.querySelector('h1')"):
                    self.js("window.__old = 0")
                    return self.js("document.body.innerHTML")
            except RuntimeError:
                pass
        raise RuntimeError("画面が変わらない")

    def back(self):
        h = self.call("Page.getNavigationHistory")
        target_id = h["entries"][h["currentIndex"] - 1]["id"]
        return self.settle(lambda: self.call("Page.navigateToHistoryEntry", entryId=target_id))


def chrome_day(app):
    site = Site(app)
    server = serve(site)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        c = Chrome(profile)
        try:
            version = c.call("Browser.getVersion")["product"]
            c.settle(lambda: c.call("Page.navigate", url=f"http://127.0.0.1:{server.server_port}/"))
            for i in range(len(GUESTS)):
                c.settle(lambda: c.js(f"document.querySelector('input').value = '{i}'; document.querySelector('button').click()"))
                after = c.settle(lambda: c.js("document.querySelector('button').click()"))
            alive, asked = len(site.sessions), len(site.log)
            now = c.back()
            first, first_asked, seen, presses = now, len(site.log) - asked, [], 1
            while True:
                seen += [g["name"] for g in GUESTS if g["name"] in now]
                h = c.call("Page.getNavigationHistory")
                if h["currentIndex"] == 0 or h["entries"][h["currentIndex"] - 1]["url"] == "about:blank":
                    break
                now = c.back()
                presses += 1
            text = "ログインしてください" in after
            return {"version": version, "logged_out": text, "sessions": alive, "first": first, "first_asked": first_asked, "presses": presses, "seen": seen}
        finally:
            c.p.terminate()
            c.p.wait()
            server.shutdown()


record = {}
for name in ("exercise", "halfway", "solution"):
    m, c = lobby_day(target(name)), chrome_day(target(name))
    print(name, "model", m["first_asked"], m["presses"], len(m["seen"]), "| chrome", c["version"], c["first_asked"], c["presses"], len(c["seen"]), c["first"][:60])
    record[name] = {"model": m, "chrome": c}
for name, r in record.items():
    if r["model"]["seen"] != r["chrome"]["seen"]:
        print(r["model"]["seen"], r["chrome"]["seen"], sep="\n")
        sys.exit(f"{name}: まねのブラウザと Chrome で、見えた人が違う")
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
