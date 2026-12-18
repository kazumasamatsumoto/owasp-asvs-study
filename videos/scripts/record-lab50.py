"""Lab50 の言語の切り替えを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … ふつうに lang=ja を送ったとき
  attack … lang に改行（%0d%0a）と Set-Cookie の行を入れて送ったとき
  other  … 決めていない言語（fr）を送ったとき
返事は手元のメモリの中で組み立てて、Python の http.client で読み直すだけ（通信はしない）。
あわせて、手元の Node.js の setHeader に同じ改行入りの値を渡したときの結果も録る（127.0.0.1 だけで動かす）。
結果は videos/recorded/lab50.json。

    python3 -I videos/scripts/record-lab50.py
"""
import importlib.util
import json
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote, unquote

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab50_header_injection"
OUT = ROOT / "videos" / "recorded" / "lab50.json"
sys.path.insert(0, str(LAB))
from _http import read_headers, to_bytes  # noqa: E402

ATTACK_URL = "/lang?lang=" + quote("ja\r\nSet-Cookie: session=evil-0001", safe="=;/:")

NODE = r"""
const http = require('node:http');
const value = process.argv[1];
const s = http.createServer((req, res) => {
  try { res.setHeader('Set-Cookie', value); res.end('ok'); }
  catch (e) { console.log(JSON.stringify({ code: e.code, message: e.message })); res.end(); }
}).listen(0, '127.0.0.1', () => {
  http.get({ host: '127.0.0.1', port: s.address().port }, (r) => { r.resume(); r.on('end', () => s.close()); });
});
"""


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab50_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(switch_language, url):
    lang = unquote(url.split("lang=", 1)[1])
    status, written = switch_language({"lang": lang})
    raw = to_bytes(status, written)
    return {
        "url": url,
        "lang": lang,
        "written": [list(h) for h in written],
        "raw": raw.decode(),
        "received": [list(h) for h in read_headers(raw)],
    }


record = {}
for name in ("exercise", "solution"):
    f = load(name).switch_language
    record[name] = {
        "normal": run(f, "/lang?lang=ja"),
        "attack": run(f, ATTACK_URL),
        "other": run(f, "/lang?lang=fr"),
    }
node = subprocess.run(["node", "-e", NODE, record["exercise"]["attack"]["written"][1][1]], capture_output=True, text=True, timeout=30)
version = subprocess.run(["node", "--version"], capture_output=True, text=True).stdout.strip()
record["node"] = {"version": version, **json.loads(node.stdout.strip().splitlines()[0])}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(OUT.read_text())
