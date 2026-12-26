"""Lab146 の宝石のお店で、暗証番号の画面の 4 通りの終わり方を、直す前（exercise）・かっこだけ足した版・合格に専用の印を使う版・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。ゲームも家族も架空のもの。結果は videos/recorded/lab146.json。

    python3 -I videos/scripts/record-lab146.py
"""
import enum
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab146_cancel_buys"
OUT = ROOT / "videos" / "recorded" / "lab146.json"
sys.path.insert(0, str(LAB))
from _game import OK, PRICE, ask_pin, buy, check_pin, new_family  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab146_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def paren(screen, family):
    """かっこを 1 組だけ足した版"""
    if (result := ask_pin(screen)) == OK:
        result = check_pin(screen, family)
    return result


Result = enum.Enum("Result", {"OK": 0, "WRONG": 1, "CANCEL": 2, "TIMEOUT": 3})


def with_enum(screen, family):
    """書き間違いはそのまま、合格を 0 ではなく専用の印 Result.OK にした版（お店の側も Result.OK とくらべる）"""
    if result := Result(ask_pin(screen)) == Result.OK:
        result = Result(check_pin(screen, family))
    return OK if result == Result.OK else 9


SCREENS = {
    "right": {"button": "enter", "pin": "4186"},
    "wrong": {"button": "enter", "pin": "0000"},
    "cancel": {"button": "cancel"},
    "timeout": {"button": "timeout"},
}
TIMES = 30
record = {"price": PRICE, "times": TIMES, "falseIsZero": False == 0, "sum": 2 + 3 * 4}
for name, approve in (("exercise", target("exercise").approve), ("paren", paren), ("enum", with_enum), ("solution", target("solution").approve)):
    cases = {}
    for key, screen in SCREENS.items():
        family = new_family()
        cases[key] = {"asked": ask_pin(screen), "returned": repr(approve(screen, family)), "message": buy(approve, family, screen), "yen": family["yen"]}
    many = new_family()
    for _ in range(TIMES):
        buy(approve, many, SCREENS["cancel"])
    record[name] = {"cases": cases, "many": {"boxes": many["boxes"], "yen": many["yen"]}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
