"""Lab149 の玄関で、止めたカード 75 枚を、直す前（exercise）・int() に入れ直すだけの版・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。マンションもカードも架空のもの。結果は videos/recorded/lab149.json。

    python3 -I videos/scripts/record-lab149.py
"""
import importlib.util
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab149_same_paper"
OUT = ROOT / "videos" / "recorded" / "lab149.json"
sys.path.insert(0, str(LAB))
from _gate import CARDS, HANAKO, LOST, touch  # noqa: E402

OPEN = "どうぞ お入りください"


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab149_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


EX, SOL = target("exercise"), target("solution")


def converted_again(stopped, text):
    """is のまま、両方を int() に入れ直す版"""
    card = int(text)
    return not any(int(str(number)) is int(str(card)) for number in stopped)


def run(can_open):
    stopped = []
    messages = [EX.stop_card(stopped, t) for t in LOST]
    opened = [t for t in LOST if touch(can_open, stopped, t) == OPEN]
    others = [str(n) for n in range(1, CARDS + 1) if str(n) not in LOST]
    alone = []  # 1 枚ずつ止めて、その番号をかざす
    for n in range(1, CARDS + 1):
        one = []
        EX.stop_card(one, str(n))
        if touch(can_open, one, str(n)) == OPEN:
            alone.append(n)
    return {"said": messages.count("停止しました"), "message": messages[0], "hanako": touch(can_open, stopped, HANAKO),
            "seven": touch(can_open, [int("7")], "7"), "opened": len(opened), "refused": len(LOST) - len(opened),
            "othersOpen": sum(touch(can_open, stopped, t) == OPEN for t in others), "others": len(others),
            "firstOpen": alone[0] if alone else None}


def compare(text):
    a, b = int(text), int(text)
    return {"is": a is b, "eq": a == b}


record = {"python": platform.python_version(), "cards": CARDS, "lost": len(LOST), "exercise": run(EX.can_open),
          "again": run(converted_again), "solution": run(SOL.can_open), "cmp7": compare("7"), "cmp1412": compare(HANAKO)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
