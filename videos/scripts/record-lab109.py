"""Lab109 の「確認コードを SMS で送る」ボタンを、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

お店を 127.0.0.1 の空いている番号で動かし、ボタンの代わりに POST を送る。返事の番号・送ったことになった SMS の数・お店が払う料金を残す。
SMS は 1 通も送らない（_site.py が数えるだけ）。お店も人も電話番号も架空のもの。時計は 1 回ごとに 1 秒進める。結果は videos/recorded/lab109.json。

    python3 -I videos/scripts/record-lab109.py
"""
import http.client
import importlib.util
import json
import sys
import threading
from collections import Counter
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab109_sms_bill"
OUT = ROOT / "videos" / "recorded" / "lab109.json"
sys.path.insert(0, str(LAB))
from _site import HOUR, PRICE_ABROAD, PRICE_JAPAN, Site, post_code  # noqa: E402

HOURS, GUESTS, NUMBERS = 6, 30, 8000  # 0:00〜6:00。その間に、ふつうのお客さんが 30 人登録する


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab109_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def night(name, phones):
    """太郎さんが 1 秒に 1 回、phones を順番に使って押し続ける一晩"""
    app, site = target(name), Site()

    class H(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def do_POST(self):
            form = parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode())
            self.send_response(post_code(app, site, form["phone"][0]))
            self.send_header("Content-Length", "0")
            self.end_headers()

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()
    c = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)

    def press(phone):
        before = site.yen
        c.request("POST", "/code", urlencode({"phone": phone}), {"Content-Type": "application/x-www-form-urlencoded"})
        r = c.getresponse()
        r.read()
        return r.status, site.yen - before

    taro, guests, hourly, first = Counter(), Counter(), [], []
    taro_yen = guest_yen = 0
    every = HOURS * HOUR // GUESTS
    for s in range(HOURS * HOUR):
        site.now = s
        if phones:
            phone = phones[s % len(phones)]
            status, yen = press(phone)
            taro[status] += 1
            taro_yen += yen
            if s < 5:
                first.append({"at": f"0:00:{s:02}", "phone": phone, "status": status, "yen": yen})
        if s % every == every // 2:
            status, yen = press(f"+8190001{s // every:05}")
            guests[status] += 1
            guest_yen += yen
        if (s + 1) % HOUR == 0:
            hourly.append(taro_yen)
    c.close()
    server.shutdown()
    return {"taro": taro, "taroYen": taro_yen, "guests": guests, "guestYen": guest_yen, "hourly": hourly, "first": first, "numbers": len(set(phones))}


CASES = {
    "quiet": [],
    "same": ["+99900000000"],
    "abroad": [f"+999{i:08}" for i in range(NUMBERS)],
    "japan": [f"+8190002{i:05}" for i in range(NUMBERS)],
}
record = {"hours": HOURS, "guests": GUESTS, "price": {"japan": PRICE_JAPAN, "abroad": PRICE_ABROAD}}
for name in ("exercise", "halfway", "solution"):
    record[name] = {k: night(name, p) for k, p in CASES.items()}
    print(name, *record[name].items(), sep="\n  ")
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print("記録した")
