"""Lab127 の「本人が認めた申込書か」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元だけ。教室も人も申込書も架空のもの。
2 つの申込書は本物の HTML なので、手元のブラウザ（Remotion に付いている chrome-headless-shell）で開いたときの文と、md5・shasum コマンドの出力も残す。
結果は videos/recorded/lab127.json。

    python3 -I videos/scripts/record-lab127.py
"""
import importlib.util
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab127_same_weight"
OUT = ROOT / "videos" / "recorded" / "lab127.json"
sys.path.insert(0, str(LAB))
from _contract import PEOPLE, START_A, START_B, Site, make_pair, price  # noqa: E402

NAME = PEOPLE[0]


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab127_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def play(name):
    app = target(name)
    site, pairs = Site(app), {n: make_pair(n) for n in PEOPLE}
    for n, (a, _) in pairs.items():
        site.agree(n, a)
    a, b = pairs[NAME]
    edited = {n: x.replace(b'"3,000"', b'"300,000"') for n, (x, _) in pairs.items()}
    assert all(edited[n] != pairs[n][0] for n in PEOPLE)
    return {"people": len(PEOPLE), "agreed": sum(site.check(n, x) for n, (x, _) in pairs.items()), "swapped": sum(site.check(n, y) for n, (_, y) in pairs.items()),
            "edited": sum(site.check(n, x) for n, x in edited.items()), "stampA": app.stamp(a), "stampB": app.stamp(b), "stampEdited": app.stamp(edited[NAME])}


def files():
    a, b = make_pair(NAME)
    out = {"size": [len(a), len(b)], "diff": [i for i in range(len(a)) if a[i] != b[i]], "headA": START_A.hex(), "headB": START_B.hex(), "price": [price(a), price(b)]}
    with tempfile.TemporaryDirectory() as d:
        for f, data in (("A.html", a), ("B.html", b)):
            Path(d, f).write_bytes(data)
        run = lambda *c: subprocess.run(c, capture_output=True, text=True, check=True, cwd=d).stdout  # noqa: E731
        out["md5"] = run("md5", "A.html", "B.html").strip().split("\n")
        out["sha256"] = run("shasum", "-a", "256", "A.html", "B.html").strip().split("\n")
        Path(d, "prof").mkdir()
        out["browser"] = json.loads(run("node", str(ROOT / "videos/scripts/open-page.mjs"), f"{d}/prof", f"{d}/A.html", f"{d}/B.html"))
    for i in (0, 1):
        assert out["browser"][i][-1] == f"受講料 月 {out['price'][i]} 円", out["browser"]
    return out


record = {"name": NAME, "files": files(), **{k: play(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
