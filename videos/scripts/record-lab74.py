"""Lab74 の「パスワードの変更」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  花子さんがログインしたまま席を離れ、通りかかった人が、その画面から新しいパスワードを送る。
  reply … 変更の画面の返事    hanako … 花子さんが、元のパスワードでログインした結果    passer … 通りかかった人が、自分で決めたパスワードでログインした結果
  confirm … 直す前のコードの前に「新しいパスワードを 2 回入れて、同じか見る」だけを足したとき（クイズの答え。足したのは、このファイルの twice）
  own … 直した後に、花子さんが、今のパスワードを入れて変えたとき（ログイン中の画面の数・お知らせのメール）
通信はしない（文字を渡すだけ）。結果は videos/recorded/lab74.json。

    python3 -I videos/scripts/record-lab74.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab74_password_change"
OUT = ROOT / "videos" / "recorded" / "lab74.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402

PASSER = "neko-no-himitsu-55"  # 通りかかった人が決めたパスワード
MINE = "momo-no-tart-0303"  # 花子さんが、自分で変えるときのパスワード


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab74_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.change_password


def attack(change, form):
    store = _shop.Store()
    sid = store.login("hanako", _shop.OLD)
    return {
        "form": form,
        "reply": change(store, sid, form),
        "hanako": _shop.login_page(store, "hanako", _shop.OLD),
        "passer": _shop.login_page(store, "hanako", PASSER),
    }


before, after = load("exercise"), load("solution")


def twice(store, sid, form):
    if form["new"] != form["again"]:
        return "2 回の入力が違います"
    return before(store, sid, form)


def own():
    store = _shop.Store()
    sid = store.login("hanako", _shop.OLD)
    store.login("hanako", _shop.OLD)  # 別の画面でもログイン中
    n = len(store.sessions)
    reply = after(store, sid, {"current": _shop.OLD, "new": MINE})
    return {"reply": reply, "screens": [n, len(store.sessions)], "mail": store.mails[0][1], "login": _shop.login_page(store, "hanako", MINE)}


record = {
    "exercise": attack(before, {"new": PASSER}),
    "solution": attack(after, {"current": "12345678", "new": PASSER}),
    "confirm": attack(twice, {"new": PASSER, "again": PASSER}),
    "own": own(),
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
