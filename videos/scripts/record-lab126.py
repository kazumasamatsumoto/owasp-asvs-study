"""Lab126 の「宅配ボックスの暗証番号」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。マンションも部屋も荷物も架空のもの。
Lab の bcrypt は「72 バイトまで」という決まりだけが同じ代わりの関数なので、本物の bcrypt（この Mac に付いている htpasswd）でも同じことを確かめて、その出力も残す。
結果は videos/recorded/lab126.json。

    python3 -I videos/scripts/record-lab126.py
"""
import importlib.util
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab126_long_name"
OUT = ROOT / "videos" / "recorded" / "lab126.json"
sys.path.insert(0, str(LAB))
from _locker import LIMIT, LONG, PARCELS, ROOMS, SHORT, Locker  # noqa: E402

ROOM = {LONG: "1203号室", SHORT: "203号室"}


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab126_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def play(name):
    app, out = target(name), {}
    for key, building in (("long", LONG), ("short", SHORT)):
        lk, wrong = Locker(app, building), "0" * app.PIN_DIGITS
        assert wrong not in lk.pins.values()
        opened = [r for r in lk.rooms if lk.open(r, wrong)]
        out[key] = {"rooms": len(lk.rooms), "tried": wrong, "opened": len(opened), "parcels": len(lk.parcels), "taken": len(lk.parcels & set(opened)),
                    "parcelAt": sorted(lk.rooms.index(r) for r in lk.parcels), "pin": lk.pins[ROOM[building]], "hasParcel": ROOM[building] in lk.parcels,
                    "right": sum(lk.open(r, p) for r, p in lk.pins.items())}
    return out


def htpasswd(building, pin, wrong):
    """本物の bcrypt。正しい番号で登録して、違う番号で確かめる"""
    who = building + ROOM[building]
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(["htpasswd", "-cbB", f"{d}/box", "box", who + pin], capture_output=True, check=True)
        kind = Path(f"{d}/box").read_text().split(":")[1][:4]
        r = subprocess.run(["htpasswd", "-vb", f"{d}/box", "box", who + wrong], capture_output=True, text=True)
    return {"cmd": f"$ htpasswd -vb box.txt box {who}{wrong}", "out": (r.stdout + r.stderr).strip(), "code": r.returncode, "kind": kind}


names = {k: {"name": b, "room": ROOM[b], "chars": len(b), "nameBytes": len(b.encode()), "idBytes": len((b + ROOM[b]).encode())} for k, b in (("long", LONG), ("short", SHORT))}
record = {"limit": LIMIT, "names": names, **{k: play(k) for k in ("exercise", "halfway", "solution")}}
record["real"] = {k: htpasswd(b, record["exercise"][k]["pin"], "0000") for k, b in (("long", LONG), ("short", SHORT))}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
