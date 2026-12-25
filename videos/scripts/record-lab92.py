"""Lab92 の家の写真置き場を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  family    … 花子さんが、家の写真置き場を自分で開く
  direct    … 占いのページが、写真置き場の名前で、そのまま取りに行く（ブラウザが中身を渡さない）
  rebinding … 占いのページを開いたあとで、攻撃者が uranai.example の住所を、写真置き場の住所に書き換える
ブラウザと DNS は手元のメモリの中だけのまね（labs/lab92_dns_rebinding/_home.py）で、通信はしない。
結果は videos/recorded/lab92.json（写真の名前は、最初の 6 枚だけ残す）。

    python3 -I videos/scripts/record-lab92.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab92_dns_rebinding"
OUT = ROOT / "videos" / "recorded" / "lab92.json"
sys.path.insert(0, str(LAB))
from _home import direct, family, rebinding  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab92_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def short(r):
    return {**r, "count": len(r["got"]), "got": r["got"][:6]}


record = {who: {f.__name__: short(f(load(who).serve)) for f in (family, direct, rebinding)} for who in ("exercise", "halfway", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
for who, cases in record.items():
    for case, r in cases.items():
        print(who, case, r["request"], r["ip"], r["status"], "送った", r["sent"], "ページに渡った", r["count"])
