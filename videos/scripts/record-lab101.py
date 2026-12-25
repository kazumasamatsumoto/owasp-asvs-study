"""Lab101 の「ログインと警報」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  holidays … お正月の 3 日間。知らない人が、会員 3,000 人に 1 回ずつ、123456 を試す
  quiet    … 知らない人が来ない、ふつうの 3 日間
お店も人も手元のメモリの中だけのもの（labs/lab101_silent_failures/_shop.py）で、通信はしない。結果は videos/recorded/lab101.json。

    python3 -I videos/scripts/record-lab101.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab101_silent_failures"
OUT = ROOT / "videos" / "recorded" / "lab101.json"
sys.path.insert(0, str(LAB))
from _shop import holidays, quiet  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab101_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "halfway", "solution"):
    m = target(name)
    record[name] = {"holidays": holidays(m), "quiet": quiet(m)}
    print(name, record[name]["holidays"]["opened"], record[name]["holidays"]["alarmAt"], record[name]["quiet"]["alarmAt"])
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
