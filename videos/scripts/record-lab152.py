"""Lab152 の見守りカメラの確かめを、直す前・and で 3 つ目を足した版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社もカメラも架空のもの。結果は videos/recorded/lab152.json。

    python3 -I videos/scripts/record-lab152.py
"""
import itertools
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab152_both_wrong"
OUT = ROOT / "videos" / "recorded" / "lab152.json"
sys.path.insert(0, str(LAB))
from _home import CAMERAS, HANAKO, HANAKO_CAMERA, PASSWORDS, WRONG_CODE, WRONG_NAME, WRONG_PASSWORD  # noqa: E402


def load(source):
    env = {}
    exec(source, env)
    return env["can_watch"]


def replaced(source, *pairs):
    for a, b in pairs:
        assert source.count(a) == 1, a
        source = source.replace(a, b)
    return source


NAMES, PWS, CODES = [HANAKO, WRONG_NAME], [PASSWORDS[HANAKO], WRONG_PASSWORD], [HANAKO_CAMERA["code"], WRONG_CODE]


def two(can):
    return {"combos": {f"{'x' if n else 'o'}{'x' if p else 'o'}": can(HANAKO_CAMERA, NAMES[n], PWS[p]) for n, p in itertools.product((0, 1), repeat=2)},
            "stranger": sum(can(c, c["owner"], WRONG_PASSWORD) for c in CAMERAS), "owners": sum(can(c, c["owner"], PASSWORDS[c["owner"]]) for c in CAMERAS)}


def three(can):
    combos = {"".join("x" if v else "o" for v in k): can(HANAKO_CAMERA, NAMES[k[0]], PWS[k[1]], CODES[k[2]]) for k in itertools.product((0, 1), repeat=3)}
    return {"combos": combos, "opens": sum(combos.values()), "stranger": sum(can(c, c["owner"], WRONG_PASSWORD, WRONG_CODE) for c in CAMERAS)}


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
ARG, COND = ("name, password):\n", "name, password, code):\n"), "not password_ok(camera, password):"
record = {"python": platform.python_version(), "cameras": len(CAMERAS), "camera": HANAKO_CAMERA["no"], "wrongPassword": WRONG_PASSWORD, "exercise": two(load(bad)), "solution": two(load(good)),
          "threeAnd": three(load(replaced(bad, ARG, (COND, COND[:-1] + ' and code != camera["code"]:')))),
          "threeOr": three(load(replaced(good, ARG, (COND, COND[:-1] + ' or code != camera["code"]:'))))}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
