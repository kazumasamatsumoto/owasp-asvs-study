"""Lab153 の貸金庫を、直す前・except を足した版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。銀行もカードも架空のもの。結果は videos/recorded/lab153.json。

    python3 -I videos/scripts/record-lab153.py
"""
import json
import platform
import sys
import warnings
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab153_red_slip"
OUT = ROOT / "videos" / "recorded" / "lab153.json"
sys.path.insert(0, str(LAB))
from _bank import BAKERY_CARD, HANAKO_BOX, LEDGER, LOG, LOST, Refused, check, door  # noqa: E402


def load(source):
    """動かせる形にする。その時に出た警告も返す"""
    with warnings.catch_warnings(record=True) as seen:
        warnings.simplefilter("always")
        code = compile(source, "exercise.py", "exec")
    env = {}
    exec(code, env)
    return env["may_open"], [f"{Path(w.filename).name}:{w.lineno}: {w.category.__name__}: {w.message}" for w in seen]


def strict(source):
    """警告をエラーにして読み込む"""
    with warnings.catch_warnings():
        warnings.simplefilter("error", SyntaxWarning)
        try:
            compile(source, "exercise.py", "exec")
        except SyntaxError as e:
            return f"{type(e).__name__}: {e.msg}"
    return None


def down(box, card):
    raise ConnectionError("台帳につながらない")


def measure(source):
    may_open, seen = load(source)
    LOG.clear()
    out = {"warnings": seen, "strict": strict(source), "hanakoBox": door(may_open, HANAKO_BOX, BAKERY_CARD)}
    out["bakery"] = sum(door(may_open, box, BAKERY_CARD) for box in LEDGER)
    out["log"] = len(LOG)
    out["lost"] = sum(door(may_open, box, card) for box, card in LEDGER.items() if card in LOST)
    out["owners"] = sum(door(may_open, box, card) for box, card in LEDGER.items() if card not in LOST)
    may_open.__globals__["check"] = down
    out["ledgerDown"] = sum(door(may_open, box, BAKERY_CARD) for box in LEDGER)
    return out


try:
    check(HANAKO_BOX, BAKERY_CARD)
    alone = None
except Refused as e:
    alone = str(e)

bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
assert bad.count("    finally:\n") == 1
withExcept = bad.replace("    finally:\n", "    except Refused:\n        return False\n    finally:\n").replace("import check", "import Refused, check")
record = {"python": platform.python_version(), "boxes": len(LEDGER), "box": HANAKO_BOX, "card": BAKERY_CARD, "lostCards": len(LOST), "checkAlone": alone,
          "exercise": measure(bad), "withExcept": measure(withExcept), "solution": measure(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
