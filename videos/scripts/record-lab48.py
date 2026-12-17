"""Lab48 のレビュー API を、直す前（exercise.py）と直した後（solution.py）で呼んで記録する。

  exercise / solution … 商品 42 のレビューの返事
  denylist            … 消す項目（本名・メール・電話・ハッシュ）を並べて直したコードの返事
  *_after             … 利用者の表に「住所」の列が増えた後の返事
DB はこのプロセスのメモリの中だけにあり、人の名前や番号は作りもの。結果は videos/recorded/lab48.json。

    python3 -I videos/scripts/record-lab48.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab48_excess_data"
OUT = ROOT / "videos" / "recorded" / "lab48.json"
HIDE = ("full_name", "email", "phone", "password_hash")


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab48_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


shop, ex, so = load("_shop"), load("exercise"), load("solution")


def denylist(db, item_id):
    """消す項目を並べる直し方。"""
    rows = json.loads(ex.reviews_api(db, item_id))
    return json.dumps([{k: v for k, v in r.items() if k not in HIDE} for r in rows], ensure_ascii=False)


def call(func, db):
    body = func(db, 42)
    reviews = json.loads(body)
    return {"bytes": len(body.encode()), "fields": list(reviews[0]), "reviews": reviews}


APIS = {"exercise": ex.reviews_api, "denylist": denylist, "solution": so.reviews_api}
db = shop.make_db()
record = {name: call(func, db) for name, func in APIS.items()}
shop.add_address(db)
record |= {f"{name}_after": call(func, db) for name, func in APIS.items()}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
for k, v in record.items():
    print(k, v["bytes"], v["fields"], v["reviews"][0])
