"""Lab128 の「受付番号を読む」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元だけ。検査センターも人も結果も架空のもの。python3 と node に、同じ番号を小数で読ませた出力も残す。
結果は videos/recorded/lab128.json。

    python3 -I videos/scripts/record-lab128.py
"""
import importlib.util
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab128_far_ruler"
OUT = ROOT / "videos" / "recorded" / "lab128.json"
sys.path.insert(0, str(LAB))
from _clinic import COUNT, HANAKO, Site, person, slip  # noqa: E402

ALL = range(1, COUNT + 1)


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab128_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def play(name, short=False):
    app = target(name)
    site = Site(app, short)
    seen = [(site.show(slip(n, short)) or {}).get("n", 0) for n in ALL]  # 0 は「見つかりません」
    return {"seen": seen, "own": sum(m == n for n, m in zip(ALL, seen)), "other": sum(m not in (0, n) for n, m in zip(ALL, seen)), "none": seen.count(0),
            "hanako": site.show(slip(HANAKO, short)), "read": [str(app.read_number(slip(n, short))) for n in range(HANAKO - 3, HANAKO + 6)]}


def run(*c):
    return subprocess.run(c, capture_output=True, text=True, check=True).stdout.strip()


num = slip(HANAKO)
py, js = f'print(int(float("{num}")))', f'console.log(Number("{num}"))'
record = {"count": COUNT, "number": num, "me": person(HANAKO), "asked": [slip(n) for n in range(HANAKO - 3, HANAKO + 6)],
          "python": [f"$ python3 -c '{py}'", run("python3", "-c", py)], "node": [f"$ node -e '{js}'", run("node", "-e", js)],
          "short": play("exercise", True), **{k: play(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
