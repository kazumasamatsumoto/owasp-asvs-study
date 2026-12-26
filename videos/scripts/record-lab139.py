"""Lab139 の給与アプリの 12 月を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

記録のファイルは一時フォルダの中だけ（ネットワークにはつながない）。社員も口座も架空のもの。結果は videos/recorded/lab139.json。

    python3 -I videos/scripts/record-lab139.py
"""
import importlib.util
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab139_full_doorbell"
OUT = ROOT / "videos" / "recorded" / "lab139.json"
sys.path.insert(0, str(LAB))
from _payroll import december  # noqa: E402

FLOODS = {"quiet": 0, "flood": 5_000, "ten": 50_000}


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab139_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"python": platform.python_version(),
          **{n: {k: december(target(n), v) for k, v in FLOODS.items()} for n in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for n in ("exercise", "halfway", "solution"):
    for k, r in record[n].items():
        print(n, k, r)
