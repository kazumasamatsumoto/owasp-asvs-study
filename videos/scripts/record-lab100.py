"""Lab100 の「円とドルの両替」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  atOnce … 10,000 円をまとめて両替して、まとめて戻す
  oneYen … 1 円だけ両替して、すぐ戻す
  tiny   … 1 円ずつドルに換え、1 セントずつ円に戻す。3 往復
  gains  … 1 円から 10,000 円まで、全部の金額で往復して、増えた金額を数える
アプリも人も手元のメモリの中だけのもの（labs/lab100_tiny_exchange/_wallet.py）で、通信はしない。結果は videos/recorded/lab100.json。

    python3 -I videos/scripts/record-lab100.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab100_tiny_exchange"
OUT = ROOT / "videos" / "recorded" / "lab100.json"
sys.path.insert(0, str(LAB))
from _wallet import at_once, gains, one_yen, tiny  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab100_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "halfway", "solution"):
    m = target(name)
    record[name] = {"atOnce": at_once(m), "oneYen": one_yen(m), "tiny": tiny(m), "gains": gains(m)}
    print(name, record[name])
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
