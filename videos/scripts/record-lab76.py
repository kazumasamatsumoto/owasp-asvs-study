"""Lab76 のお店を、直す前（exercise.py）と直した後（solution.py）で、カフェの Wi-Fi から使って記録する。

  login … http://cake.example/login を開いてログインしたとき。ブラウザの行き来と、近くの席で見えたもの
  link … https でログインしたあとに、http のリンクを 1 回開いたとき
  redirect_only … 直す前のコードに、https への案内だけを足したとき（クイズの答え。足したのは、このファイルの redirect_only）
TLS は本物だが、メモリの中だけで行う（labs/lab76_plain_http/_cafe.py）。通信はしない。結果は videos/recorded/lab76.json。

    python3 -I videos/scripts/record-lab76.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab76_plain_http"
OUT = ROOT / "videos" / "recorded" / "lab76.json"
sys.path.insert(0, str(LAB))
from _cafe import Browser, Wifi  # noqa: E402
from _shop import HOST, SID, Response  # noqa: E402

PASSWORD = "hana-cake-2026"
FORM = f"email=hanako@example.com&password={PASSWORD}"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab76_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.serve


before, after = load("exercise"), load("solution")


def redirect_only(req):
    if req.scheme == "http":
        return Response(301, {"Location": f"https://{HOST}{req.path}"})
    return before(req)


def seen(raw):
    """見えたもの。文字として読めれば行ごとに、暗号ならはじめと最後の 16 進で。"""
    try:
        return {"readable": True, "lines": raw.decode().split("\r\n")}
    except UnicodeDecodeError:
        return {"readable": False, "bytes": len(raw), "tail": raw[-96:].hex(" "), "has_host": HOST.encode() in raw}


def run(serve, start, link=None):
    wifi = Wifi()
    b = Browser(serve, wifi)
    b.open(start)
    body = b.submit(FORM).body
    if link:
        b.open(link)
    steps = [{"method": m, "url": u, "status": s, "seen": seen(w)} for (m, u, s), w in zip(b.trail, wifi.seen, strict=True)]
    return {"body": body, "steps": steps, "password_readable": wifi.can_read(PASSWORD), "sid_readable": wifi.can_read(SID)}


HTTP, HTTPS, LINK = f"http://{HOST}/login", f"https://{HOST}/login", f"http://{HOST}/cakes"
record = {
    "exercise": {"login": run(before, HTTP), "link": run(before, HTTPS, LINK)},
    "solution": {"login": run(after, HTTP), "link": run(after, HTTPS, LINK)},
    "redirect_only": run(redirect_only, HTTP, LINK),
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
