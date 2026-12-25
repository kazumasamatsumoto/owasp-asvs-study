"""Lab82 の福引を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal     … 太郎が 1 回引き、もらった Cookie を持ったまま、もう 1 回引く
  attack     … 新しい箱で、太郎が Cookie を消しながら 100 回引く。そのあと花子が 1 回引く
  twoDevices … 新しい箱で、太郎がスマートフォンとパソコンから 1 回ずつ引く（クイズの答え）
通信はしない（手元のメモリの中の架空のお店だけ）。結果は videos/recorded/lab82.json。

    python3 -I videos/scripts/record-lab82.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab82_one_draw"
OUT = ROOT / "videos" / "recorded" / "lab82.json"
sys.path.insert(0, str(LAB))
from _box import left, new_box  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab82_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def visit(mod, db, member, cookies):
    status, result, given = mod.draw(db, member, cookies)
    return {"member": member, "cookies": cookies, "status": status, "result": result, "given": given}


def run(mod):
    db = new_box()
    first = visit(mod, db, "taro", {})
    normal = {"first": first, "second": visit(mod, db, "taro", first["given"]), "left": left(db)}

    db = new_box()
    tries = [visit(mod, db, "taro", {}) for _ in range(100)]
    won = [t["result"] for t in tries if t["status"] == 200]
    attack = {
        "tries": len(tries),
        "ok": len(won),
        "refused": sum(t["status"] == 403 for t in tries),
        "first3": tries[:3],
        "won": {p: won.count(p) for p in sorted(set(won))},
        "left": left(db),
        "order": won,
        "hanako": visit(mod, db, "hanako", {}),
    }

    db = new_box()
    two = {"phone": visit(mod, db, "taro", {}), "pc": visit(mod, db, "taro", {})}
    return {"normal": normal, "attack": attack, "twoDevices": two}


record = {name: run(load(name)) for name in ("exercise", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
short = json.loads(OUT.read_text())
for r in short.values():
    r["attack"]["order"] = "…"
print(json.dumps(short, ensure_ascii=False))
print([(i + 1, p) for i, p in enumerate(record["exercise"]["attack"]["order"]) if "参加" not in p])
