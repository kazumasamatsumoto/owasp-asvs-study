"""Lab138 の「リンクの先を見せる」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ（ネットワークにはつながない）。名簿は架空のもの。結果は videos/recorded/lab138.json。

    python3 -I videos/scripts/record-lab138.py
"""
import importlib.util
import json
import platform
import socket
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab138_octopus_taxi"
OUT = ROOT / "videos" / "recorded" / "lab138.json"
sys.path.insert(0, str(LAB))
from _travel import INN, OFFICE, PEOPLE, attempt  # noqa: E402

HOSTS = {"inn": INN, "plain": OFFICE, "octal": "012.0.0.5", "hex": "0xa.0.0.5", "one": "167772165"}


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab138_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"python": platform.python_version(), "people": PEOPLE,
          "checker": int("012"), "connector": socket.inet_ntoa(socket.inet_aton("012.0.0.5")),
          **{n: {k: attempt(target(n), h) for k, h in HOSTS.items()} for n in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(record["checker"], record["connector"])
for n in ("exercise", "halfway", "solution"):
    for r in record[n].values():
        print(n, r["host"], "refused " + r["why"] if r["refused"] else f"→ {r['went']} {r['lines']} 行 {r['head'][:2]}")
