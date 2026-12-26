"""Lab150 の SIM の再発行に、電話番号しか知らない申し込みを送り、直す前・確かめを足しただけの版・直した後で録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も電話番号も架空のもの。結果は videos/recorded/lab150.json。

    python3 -I videos/scripts/record-lab150.py
"""
import importlib.util
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab150_early_exit"
OUT = ROOT / "videos" / "recorded" / "lab150.json"
sys.path.insert(0, str(LAB))
from _shop import ALL_NUMBERS, CONTRACTS, HANAKO, SENT, address_matches, reissue, right_form, wrong_form  # noqa: E402

NOBODY = next(n for n in ALL_NUMBERS if n not in CONTRACTS)


def run(name, extra=()):
    spec = importlib.util.spec_from_file_location(f"lab150_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    used = []  # 実際に呼ばれた確かめ

    def watch(check):
        def call(form):
            used.append(check.__name__)
            return check(form)
        return call

    mod.CHECKS = [watch(c) for c in [*mod.CHECKS, *extra]]

    def say(form):
        used.clear()
        return {"said": reissue(mod.refuse_reason, form), "used": list(used)}

    hanako = right_form(HANAKO)
    return {"checks": len(mod.CHECKS), "stranger": say(wrong_form(HANAKO)), "owner": say(hanako), "nobody": say(wrong_form(NOBODY)),
            "birthday": say({**hanako, "birthday": "2000-01-31"}), "pin": say({**hanako, "pin": "0000"}),
            "sent": sum(say(wrong_form(n))["said"] == SENT for n in ALL_NUMBERS),
            "owners": sum(say(right_form(n))["said"] == SENT for n in CONTRACTS)}


record = {"python": platform.python_version(), "contracts": len(CONTRACTS), "tried": len(ALL_NUMBERS), "number": HANAKO, "nobodyNumber": NOBODY,
          "exercise": run("exercise"), "more": run("exercise", [address_matches]), "solution": run("solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
