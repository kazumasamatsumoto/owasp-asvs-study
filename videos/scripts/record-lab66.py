"""Lab66 のページを、直す前（exercise.py）と直した後（solution.py）で開いて記録する。

  lower  … ログインなしで /admin/orders     attack … ログインなしで /Admin/orders（A だけ大文字）
  menu   … だれでも見てよいページ           tencho … 店長が /admin/orders
  spellings … admin の 5 文字の大文字・小文字の組み合わせ 32 通りを、ログインなしで全部開いた数
  one_more  … 直す前の門番に「/Admin も止める」を 1 行足しただけのとき（クイズの答え）
通信はしない。結果は videos/recorded/lab66.json。

    python3 -I videos/scripts/record-lab66.py
"""
import importlib.util
import itertools
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab66_case_sensitivity"
OUT = ROOT / "videos" / "recorded" / "lab66.json"
sys.path.insert(0, str(LAB))
CASES = {
    "menu": ("/menu", None),
    "lower": ("/admin/orders", None),
    "attack": ("/Admin/orders", None),
    "tencho": ("/admin/orders", "tencho"),
}
SPELLINGS = [f"/{''.join(c)}/orders" for c in itertools.product(*((c, c.upper()) for c in "admin"))]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab66_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def summary(open_page):
    opened = [p for p in SPELLINGS if open_page(p)[0] == 200]
    return {"all": len(SPELLINGS), "opened": len(opened), "examples": [p for p in ("/ADMIN/orders", "/aDmin/orders") if p in opened]}


record = {}
for target in ("exercise", "solution"):
    mod = load(target)
    record[target] = {}
    for key, (path, user) in CASES.items():
        code, body = mod.open_page(path, user)
        record[target][key] = {"path": path, "user": user, "code": code, "body": body}
    record[target]["spellings"] = summary(mod.open_page)

before = load("exercise").open_page
record["one_more"] = summary(lambda p: (403, "店長だけのページです") if p.startswith("/Admin") else before(p))
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
