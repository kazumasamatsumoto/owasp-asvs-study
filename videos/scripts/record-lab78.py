"""Lab78 の会員登録とログインを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  attack … ほかの人が、半角の hanako で登録 → 全角の ｈａｎａｋｏ で登録 → その名前と自分のパスワードでログイン
  owner  … 花子さん本人が、半角と全角の名前でログイン（直した後だけ）
  look   … 直した後のコードから「使える字を決める」を外し、キリル文字の а を混ぜて登録 → ログイン（クイズの答え）
通信はしない（手元のメモリの中だけ）。結果は videos/recorded/lab78.json。

    python3 -I videos/scripts/record-lab78.py
"""
import importlib.util
import json
import re
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab78_alternate_name"
OUT = ROOT / "videos" / "recorded" / "lab78.json"
sys.path.insert(0, str(LAB))
from _members import Members  # noqa: E402

OWNER = "sakura-to-neko-7"
OTHER = "betsu-no-hito-55"
WIDE = "ｈａｎａｋｏ"
LOOK = "h\u0430nako"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab78_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mod, steps):
    members, rows = Members(), []
    for what, name, password in steps:
        call = mod.register if what == "登録" else mod.login
        status, text = call(members, name, password)
        rows.append({"what": what, "name": name, "status": status, "text": text})
    return rows


ATTACK = [("登録", "hanako", OTHER), ("登録", WIDE, OTHER), ("ログイン", WIDE, OTHER)]
before, after, loose = load("exercise"), load("solution"), load("solution")
record = {
    "exercise": {"attack": run(before, ATTACK)},
    "solution": {
        "attack": run(after, ATTACK),
        "owner": run(after, [("ログイン", "hanako", OWNER), ("ログイン", WIDE, OWNER)]),
    },
}
loose.re = SimpleNamespace(fullmatch=lambda _pattern, name: re.match("", name))  # 使える字の確認だけを外す
record["look"] = run(loose, [("登録", LOOK, OTHER), ("ログイン", LOOK, OTHER)])
record["strict"] = run(after, [("登録", LOOK, OTHER)])
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
