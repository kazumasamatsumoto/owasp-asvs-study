"""Lab57 の管理画面を、直す前（exercise.py）と直した後（solution.py）で、次の 4 通りで開いて記録する。

  staff   … 社内の人がプロキシ経由で開く
  outside … 社外の人がプロキシ経由で開く
  forged  … 社外の人が X-Forwarded-For: 社内の IP を自分で付けて、プロキシ経由で開く
  direct  … 社外の人が同じヘッダを付けて、プロキシを通らずに直接開く
  junk    … 社内の人が余計な X-Forwarded-For（192.0.2.99）を付けて、プロキシ経由で開く（クイズの答え）
各ケースで、送ったヘッダ・アプリに届いた remote_addr と X-Forwarded-For・アプリが決めた IP・返事を残す。
プロキシもリクエストも手元のメモリの中だけのまね（labs/lab57_forwarded_ip/_proxy.py）で、通信はしない。
結果は videos/recorded/lab57.json。

    python3 -I videos/scripts/record-lab57.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab57_forwarded_ip"
OUT = ROOT / "videos" / "recorded" / "lab57.json"
sys.path.insert(0, str(LAB))
from _proxy import PROXY_IP, direct, forward  # noqa: E402

STAFF = "198.51.100.7"
OUTSIDE = "203.0.113.50"
CASES = {
    "staff": (forward, STAFF, {}),
    "outside": (forward, OUTSIDE, {}),
    "forged": (forward, OUTSIDE, {"X-Forwarded-For": STAFF}),
    "direct": (direct, OUTSIDE, {"X-Forwarded-For": STAFF}),
    "junk": (forward, STAFF, {"X-Forwarded-For": "192.0.2.99"}),
}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab57_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"proxy": PROXY_IP, "staff": STAFF, "outside": OUTSIDE}
for name in ("exercise", "solution"):
    mod = load(name)
    record[name] = {}
    for key, (how, peer, sent) in CASES.items():
        req = how(peer, sent)
        status, body = mod.admin_page(req)
        record[name][key] = {
            "peer": peer,
            "via": how.__name__,
            "sent": sent.get("X-Forwarded-For"),
            "remote_addr": req["remote_addr"],
            "xff": req["headers"].get("X-Forwarded-For"),
            "ip": mod.client_ip(req),
            "status": status,
            "body": body,
        }
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
