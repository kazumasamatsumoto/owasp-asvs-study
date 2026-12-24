"""Lab60 のサイトに、直す前（exercise.py）と直した後（solution.py）で、リクエストを順に送って記録する。

  normal  … 口コミを 1 件書く人の後に、花子さんがマイページを開く
  attack  … 長さを 2 通りに書いたリクエストの後に、花子さんがマイページを開く
  chunked … Transfer-Encoding だけのふつうの口コミ（クイズの答え）
前と後ろのサーバーは手元のメモリの中だけのまね（labs/lab60_request_smuggling/_site.py）で、通信はしない。
結果は videos/recorded/lab60.json。

    python3 -I videos/scripts/record-lab60.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab60_request_smuggling"
OUT = ROOT / "videos" / "recorded" / "lab60.json"
sys.path.insert(0, str(LAB))
from _site import HANAKO, Site, attack, request, review  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab60_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "solution"):
    read = load(name).read_request
    a, b, c = Site(read), Site(read), Site(read)
    record[name] = {
        "normal": [a.send(review("good cake")), a.send(HANAKO)],
        "attack": [b.send(attack(5 + len(HANAKO))), b.send(HANAKO)],
        "chunked": c.send(request("POST /review", "Transfer-Encoding: chunked", body="9\r\ntext=good\r\n0\r\n\r\n")),
    }
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
