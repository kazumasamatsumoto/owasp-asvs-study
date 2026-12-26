"""Lab140 の追跡ページで、ふつうの番号と、同じ棚に集まる番号を調べる時間を、直す前（exercise）と直した後（solution）で測る。

手元の Python だけで動かす（ネットワークにはつながない）。荷物も番号も架空のもの。結果は videos/recorded/lab140.json。

    python3 -I videos/scripts/record-lab140.py     # 1 分ほどかかる
"""
import importlib.util
import json
import platform
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab140_same_shelf"
OUT = ROOT / "videos" / "recorded" / "lab140.json"
sys.path.insert(0, str(LAB))
from _parcel import HANAKO, PARCELS, measure, ordinary, queue, same_shelf  # noqa: E402

COUNT = 20_000
LETTERS = 20


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab140_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def shelves(keys):
    """番号が、いくつの棚に分かれるか（棚の番号の種類）"""
    return len({hash(k) for k in keys})


bad, normal = same_shelf(COUNT), ordinary(COUNT)
record = {"python": platform.python_version(), "count": COUNT, "bytes": len(",".join(bad)), "hanako": target("exercise").track(HANAKO, PARCELS)[0],
          "shelves": {"int_normal": shelves(map(int, normal)), "int_bad": shelves(map(int, bad)), "str_bad": shelves(bad)}}
SIZES = {"quarter": COUNT // 4, "half": COUNT // 2, "bad": COUNT}
for name in ("exercise", "solution"):
    m = target(name)
    r = {"normal": measure(m, normal, 3), **{k: float("inf") for k in SIZES}}
    end = time.monotonic() + (45 if name == "exercise" else 1)
    while time.monotonic() < end:  # ほかの処理の影響をならすため、大きさを変えながら、交互に測り、いちばん短い値を使う
        for k, n in SIZES.items():
            r[k] = min(r[k], measure(m, bad[:n]))
    record[name] = {**{k: round(v, 4) for k, v in r.items()}, "queue": queue(r["bad"], LETTERS)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
