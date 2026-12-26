"""Lab147 の会員サイトで、二段階認証をオンにした 312 人を、直す前（exercise）・返事だけ直した版・ログインが設定を見ない入口・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。お店も会員も架空のもの。結果は videos/recorded/lab147.json。

    python3 -I videos/scripts/record-lab147.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab147_dead_switch"
OUT = ROOT / "videos" / "recorded" / "lab147.json"
sys.path.insert(0, str(LAB))
from _points import MEMBERS, TURNED_ON, login, new_members, same, tap_switch  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab147_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


EX, SOL = target("exercise"), target("solution")


def honest_only(member, sent):
    """しまう項目は足し忘れたまま、返事だけ正直にした版"""
    if set(sent) - set(EX.SAVES):
        return "保存できませんでした"
    return EX.save_settings(member, sent)


def pc_login(member, password, code=""):
    """パソコン用の、もう 1 つの入口。二段階認証の設定を見ていない"""
    return "ログインしました" if same(password, member["password"]) else "パスワードが違います"


def run(save, door):
    members = new_members()
    screens = [tap_switch(save, m) for m in members[:TURNED_ON]]
    only = [door(m, m["password"]) for m in members[:TURNED_ON]]
    code = [door(m, m["password"], m["phone_code"]) for m in members[:TURNED_ON]]
    entered = [m for m, r in zip(members, only) if r == "ログインしました"]
    h = members[0]
    return {"switch": screens[0]["switch"], "message": screens[0]["message"], "stored": h["two_step"], "passwordOnly": only[0], "withCode": code[0],
            "wrong": door(h, "guess"), "saidSaved": sum(s["message"] == "保存しました" for s in screens),
            "storedOn": sum(m["two_step"] for m in members), "enteredPasswordOnly": len(entered), "enteredWithCode": code.count("ログインしました"),
            "pointsOpen": sum(m["points"] for m in entered)}


record = {"members": MEMBERS, "turnedOn": TURNED_ON, "hanakoPoints": new_members()[0]["points"],
          "exercise": run(EX.save_settings, login), "honest": run(honest_only, login),
          "pcDoor": run(SOL.save_settings, pc_login), "solution": run(SOL.save_settings, login)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
