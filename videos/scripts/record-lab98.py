"""Lab98 の「ボーナスの明細のページ」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  two      … 太郎さんが開いて、待っている間に、花子さんも開く
  oneByOne … 240 人が、1 人ずつ、前の人が終わってから開く
  together … 240 人が、前の人が終わるのを待たずに、次々と開く
会社も人も手元のメモリの中だけのもの（labs/lab98_shared_memo/_office.py）で、通信はしない。結果は videos/recorded/lab98.json。

    python3 -I videos/scripts/record-lab98.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab98_shared_memo"
OUT = ROOT / "videos" / "recorded" / "lab98.json"
sys.path.insert(0, str(LAB))
from _office import one_by_one, together, two  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab98_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "halfway", "solution"):
    m = target(name)
    record[name] = {"two": two(m), "oneByOne": one_by_one(m), "together": together(m)}
    print(name, record[name]["two"], record[name]["oneByOne"]["wrong"], record[name]["together"]["wrong"])
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
