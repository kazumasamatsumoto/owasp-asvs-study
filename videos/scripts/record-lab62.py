"""Lab62 のお店のログインを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … 花子さん本人。パスワード → 番号 → マイページ
  skip   … 花子さんのパスワードだけを知っている犯人。番号の画面を無視して、マイページを直接開く
  wrong  … 犯人が番号をでたらめに入れて断られ、その後マイページを直接開く
partial は、直す前のコードのまま、マイページにだけ「番号を入れたか」の確認を足した場合（クイズの答え）。
お店とブラウザは labs/lab62_skip_second_step/_shop.py のまねで、通信はしない。結果は videos/recorded/lab62.json。

    python3 -I videos/scripts/record-lab62.py
"""
import importlib.util
import json
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab62_skip_second_step"
OUT = ROOT / "videos" / "recorded" / "lab62.json"
sys.path.insert(0, str(LAB))
from _shop import Browser, Shop  # noqa: E402

PW = "sakura-2019"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab62_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def play(pages, *steps):
    b = Browser(Shop(pages))
    for name, *args in steps:
        getattr(b, name)(*args)
    return b.log


def run(pages):
    return {
        "normal": play(pages, ("login", "hanako", PW), ("code", "402913"), ("mypage",)),
        "skip": play(pages, ("login", "hanako", PW), ("mypage",)),
        "wrong": play(pages, ("login", "hanako", PW), ("code", "000000"), ("mypage",)),
    }


EX = load("exercise")


def code_marked(shop, session, number):
    res = EX.code(shop, session, number)
    if res["status"] == 302:
        session["code_ok"] = True
    return res


def mypage_checked(shop, session):
    if not session.get("code_ok"):
        return {"status": 302, "body": "/code へ"}
    return EX.mypage(shop, session)


PARTIAL = SimpleNamespace(login=EX.login, code=code_marked, mypage=mypage_checked, orders=EX.orders)
record = {
    "exercise": run(EX),
    "solution": run(load("solution")),
    "partial": play(PARTIAL, ("login", "hanako", PW), ("mypage",), ("orders",)),
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False))
