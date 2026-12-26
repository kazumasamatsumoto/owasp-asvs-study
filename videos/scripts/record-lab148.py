"""Lab148 の日記アプリで、ブロックを押した 430 人を、直す前（exercise）・整数かどうかだけ確かめる版・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。アプリも会員も架空のもの。結果は videos/recorded/lab148.json。

    python3 -I videos/scripts/record-lab148.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab148_two_cards"
OUT = ROOT / "videos" / "recorded" / "lab148.json"
sys.path.insert(0, str(LAB))
from _diary import BLOCKERS, DIARY, HANAKO, MEMBERS, STRANGER, new_pairs, read_diary  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab148_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


EX, SOL = target("exercise"), target("solution")
CLOSED = "この日記は 表示できません"


def type_checked(blocks, me, other):
    """順番は逆のまま、2 つとも整数かどうかだけ確かめる版"""
    if type(me) is not int or type(other) is not int:
        raise TypeError("会員番号ではありません")
    return EX.press_block(blocks, me, other)


def run(press, can_read):
    blocks, pairs = set(), new_pairs()
    messages = [press(blocks, me, other) for me, other in pairs]
    theirs = [read_diary(can_read, blocks, me, other) for me, other in pairs]  # 相手が、押した人の日記を開く
    mine = [read_diary(can_read, blocks, other, me) for me, other in pairs]    # 押した人が、相手の日記を開く
    return {"message": messages[0], "said": messages.count("ブロックしました"), "strangerSees": theirs[0], "hanakoSees": mine[0],
            "stillVisible": sum(t != CLOSED for t in theirs), "blockerShutOut": mine.count(CLOSED)}


def by_order():
    """直した関数を、前と同じ「順番だけ」の書き方で呼ぶ"""
    blocks = set()
    try:
        SOL.add_block(blocks, STRANGER, HANAKO)
    except TypeError as e:
        return {"error": f"{type(e).__name__}: {e}", "stored": len(blocks)}


def swapped_names():
    """名前を付けて、並べる順番だけ入れかえる"""
    a, b = set(), set()
    SOL.add_block(a, owner=HANAKO, reader=STRANGER)
    SOL.add_block(b, reader=STRANGER, owner=HANAKO)
    return a == b


record = {"members": MEMBERS, "blockers": BLOCKERS, "diary": DIARY, "exercise": run(EX.press_block, EX.can_read),
          "typed": run(type_checked, EX.can_read), "solution": run(SOL.press_block, SOL.can_read),
          "byOrder": by_order(), "swappedNamesSame": swapped_names()}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
