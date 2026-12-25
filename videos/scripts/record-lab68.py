"""Lab68 のチャージを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  tampered … 金額を 9000 に書き換えた URL      opens … 本物の同じ URL を 5 回受け取る（回ごとの残高）
  other … 別の支払い（同じ人・同じ金額）の URL
  time_only … 直す前のコードの前に「作ってから 5 分を過ぎた URL は断る」を足しただけのとき（クイズの答え。時計は数字で渡す）
通信はしない（URL は文字として渡すだけ）。結果は videos/recorded/lab68.json。

    python3 -I videos/scripts/record-lab68.py
"""
import importlib.util
import json
import sys
from pathlib import Path
from urllib.parse import parse_qsl, urlsplit

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab68_replay"
OUT = ROOT / "videos" / "recorded" / "lab68.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab68_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(fn, db, *args):
    code, body = fn(db, *args)
    return {"code": code, "body": body, "balance": _shop.balance(db, "hanako")}


url = _shop.pay_url(pay="P-7001", user="hanako", yen="1000")
other = _shop.pay_url(pay="P-7002", user="hanako", yen="1000")
record = {"url": url}
for target in ("exercise", "solution"):
    charged = load(target).charged
    db = _shop.open_db()
    record[target] = {
        "tampered": run(charged, db, url.replace("yen=1000", "yen=9000")),
        "opens": [run(charged, db, url) for _ in range(5)],
        "other": run(charged, db, other),
    }

before = load("exercise").charged
START = 1_800_000_000


def time_only(db, url, now):
    made = int(dict(parse_qsl(urlsplit(url).query))["at"])
    return (410, "期限切れの URL です") if now - made > 300 else before(db, url)


dated = _shop.pay_url(pay="P-7001", user="hanako", yen="1000", at=str(START))
db = _shop.open_db()
record["time_only"] = [{"sec": s, **run(time_only, db, dated, START + s)} for s in (10, 20, 30, 40, 50, 301)]
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False))
