"""Lab151 の給料の振り込みを、直す前・ループの前で 1 回だけ空にした版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も口座も架空のもの。結果は videos/recorded/lab151.json。

    python3 -I videos/scripts/record-lab151.py
"""
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab151_unwiped_board"
OUT = ROOT / "videos" / "recorded" / "lab151.json"
sys.path.insert(0, str(LAB))
from _company import ACCOUNTS, HANAKO, STAFF, TARO, TARO_ACCOUNT, send, shared, wrong  # noqa: E402

LOOP = "    for person in staff:\n"


def run(source):
    env = {}
    exec(source, env)
    make = env["make_transfers"]

    def alone(people):
        try:
            r = send(make(people, ACCOUNTS))
            return {"sent": len(r["sent"]), "wrong": len(wrong(r["sent"])), "held": len(r["held"])}
        except Exception as e:  # noqa: BLE001
            return {"error": type(e).__name__}

    r = send(make(STAFF, ACCOUNTS))
    bad = wrong(r["sent"])
    i = STAFF.index(HANAKO)
    return {"near": make(STAFF, ACCOUNTS)[i - 1:i + 2], "sent": len(r["sent"]), "held": len(r["held"]), "total": sum(t[2] for t in r["sent"]),
            "wrong": len(bad), "wrongYen": sum(t[2] for t in bad), "taro": sum(t[2] for t in r["sent"] if t[1] == TARO_ACCOUNT), "shared": len(shared(r["sent"])),
            "hanakoAlone": alone([HANAKO]), "registeredOnly": alone([p for p in STAFF if p["id"] in ACCOUNTS][:3]), "pair": alone([TARO, HANAKO])}


bad_source = (LAB / "exercise.py").read_text()
assert bad_source.count(LOOP) == 1
record = {"python": platform.python_version(), "staff": len(STAFF), "missing": len(STAFF) - len(ACCOUNTS), "payroll": sum(p["pay"] for p in STAFF),
          "hanakoPay": HANAKO["pay"], "taroPay": TARO["pay"], "exercise": run(bad_source),
          "once": run(bad_source.replace(LOOP, "    account = None\n" + LOOP)), "solution": run((LAB / "solution.py").read_text())}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
