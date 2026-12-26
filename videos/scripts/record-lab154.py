"""Lab154 のギフトカードのチャージを、直す前・大文字にそろえるだけの版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。お店もカードも架空のもの。結果は videos/recorded/lab154.json。

    python3 -I videos/scripts/record-lab154.py
"""
import base64
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab154_two_spellings"
OUT = ROOT / "videos" / "recorded" / "lab154.json"
sys.path.insert(0, str(LAB))
from _shop import OTHERS, PRICE, TARO_CARD, USED, as_people_type, case_ways, hyphen_ways  # noqa: E402

N = 1000


def measure(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    charge = env["charge"]

    def total(texts):
        USED.clear()
        got = [charge(t) for t in texts]
        return {"tried": len(got), "ok": sum(g > 0 for g in got), "yen": sum(got)}

    out = {"sameTwice": [], "case": total(case_ways(TARO_CARD, N)), "hyphen": total(hyphen_ways(TARO_CARD, N)), "people": total(as_people_type(OTHERS))}
    USED.clear()
    out["sameTwice"] = [charge(TARO_CARD), charge(TARO_CARD)]
    USED.clear()
    out["first3"] = [[t, charge(t)] for t in case_ways(TARO_CARD, 3)]
    out["usedAfter3"] = sorted(USED)
    return out


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
assert bad.count("    if text in USED:\n") == 1
upper = bad.replace("    if text in USED:\n", "    text = text.upper()\n    if text in USED:\n")
nonce = base64.b64encode(b"hidamari-nonce16").decode()
spaced = nonce[:4] + " " + nonce[4:]
b64 = {"a": nonce, "b": spaced, "sameText": nonce == spaced, "sameBytes": base64.b64decode(nonce) == base64.b64decode(spaced)}
record = {"python": platform.python_version(), "price": PRICE, "card": TARO_CARD, "n": N, "base64": b64, "hyphen3": hyphen_ways(TARO_CARD, 4)[1:],
          "exercise": measure(bad), "upperOnly": measure(upper), "solution": measure(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
