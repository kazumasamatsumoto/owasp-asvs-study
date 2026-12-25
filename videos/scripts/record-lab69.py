"""Lab69 の「次からパスワードを省く Cookie」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  set_cookie … 太郎さんがログインしたときに渡す Set-Cookie
  none … Cookie なし    own … もらったまま    hanako … 値を hanako に書き換え    one … もらった値の最後の 1 文字だけ書き換え
  base64 … 直す前のコードで、名前を Base64 にして渡し、読むときに戻すようにしただけのとき（クイズの答え）
通信はしない（ヘッダは文字として渡すだけ）。結果は videos/recorded/lab69.json。

    python3 -I videos/scripts/record-lab69.py
"""
import base64
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab69_trusted_cookie"
OUT = ROOT / "videos" / "recorded" / "lab69.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab69_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mypage, store, cookie):
    code, body = mypage(store, cookie)
    return {"cookie": cookie, "code": code, "body": body}


record = {}
for target in ("exercise", "solution"):
    mod = load(target)
    store = _shop.Store()
    header = mod.remember(store, "taro")
    mod.remember(store, "hanako")  # 花子さんも、前にログインしたことがある
    own = header.split(";")[0]
    # 32 バイトの base64url は最後の 1 文字に使わないビットがあるが、番号は文字のまま比べるので 1 文字でも違えば別の番号
    one = own[:-1] + ("A" if own[-1] != "A" else "B")
    record[target] = {
        "set_cookie": header,
        "none": run(mod.mypage, store, ""),
        "own": run(mod.mypage, store, own),
        "hanako": run(mod.mypage, store, "remember=hanako"),
        "one": run(mod.mypage, store, one),
        "ledger": [{"token": t, "user": u} for t, u in store.tokens.items()],
    }

before = load("exercise").mypage


def b64_page(store, cookie):
    try:
        name = base64.b64decode(_shop.read_cookie(cookie)).decode()
    except ValueError:
        name = ""
    return before(store, f"remember={name}")


record["base64"] = [
    {"name": n, **run(b64_page, _shop.Store(), "remember=" + base64.b64encode(n.encode()).decode())}
    for n in ("taro", "hanako")
]
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
