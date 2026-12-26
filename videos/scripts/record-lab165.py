"""Lab165 の小児科の「声の連絡」を、直す前・直した後・上限を付けた版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない。AI は、料金を引いて文を返すだけの代役）。
小児科も人も架空のもの。結果は videos/recorded/lab165.json。

    python3 -I videos/scripts/record-lab165.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab165_cook_first"
OUT = ROOT / "videos" / "recorded" / "lab165.json"
sys.path.insert(0, str(LAB))
from _live import BUDGET, FEVER, FROG, HANAKO, KAGEROU, PRICE, new_clinic, voice  # noqa: E402

FAMILIES, FROGS, HOUR, DAYS = 86, 50, 60, 31  # 朝に送る人数・カエルの声の本数と長さ（分）は、この Lab で決めた値
PARENTS = [HANAKO] + [f"保護者 {n}" for n in range(2, FAMILIES + 1)]


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(call, *args):
    try:
        call(*args)
        return "ok"
    except Exception as e:  # 記録のために、何のエラーかを書きとめる
        return f"{type(e).__name__}: {e}"


def night(source, member=False, minutes=HOUR):
    """月の初めの夜、カゲロウさんがカエルの声を送る。朝、86 人の保護者が送る"""
    m, clinic = fresh(source), new_clinic(PARENTS + [KAGEROU] * member)
    frogs = [attempt(m.receive, clinic, KAGEROU, voice(FROG, minutes)) for _ in range(FROGS)]
    left = clinic.budget
    morning = [attempt(m.receive, clinic, p, voice(FEVER if p == HANAKO else "きょう、お休みします")) for p in PARENTS]
    return {"frogs": FROGS, "minutes": minutes, "refused": sum(f != "ok" for f in frogs), "frog": frogs[0], "lastFrog": frogs[-1],
            "spent": BUDGET - left, "left": left, "families": FAMILIES, "arrived": morning.count("ok"), "hanako": morning[0],
            "desk": len([1 for s, _ in clinic.inbox if s != KAGEROU])}


def ordinary(source):
    """ふつうの 1 か月。毎朝 86 人が送る。登録の無い人の声は、短くても断る"""
    m, clinic = fresh(source), new_clinic(PARENTS)
    for _ in range(DAYS):
        for p in PARENTS:
            m.receive(clinic, p, voice(FEVER))
    other = new_clinic(PARENTS)
    refused = attempt(m.receive, other, KAGEROU, voice(FROG))
    return {"days": DAYS, "sent": DAYS * FAMILIES, "desk": len(clinic.inbox), "spent": BUDGET - clinic.budget,
            "other": refused, "otherDesk": len(other.inbox), "otherSpent": BUDGET - other.budget}


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
CALL = "    text = transcribe(clinic, voice)  # 1 分 10 円\n"
LIMIT = '''    today = clinic.__dict__.setdefault("today", {})
    if voice.minutes > 3 or today.get(sender, 0) >= 5:
        raise ValueError("1 本 3 分、1 日 5 本までです")
    today[sender] = today.get(sender, 0) + 1
'''
before, after = change(good, CALL, LIMIT + CALL), change(good, CALL, CALL + LIMIT)

record = {"python": platform.python_version(), "price": PRICE, "budget": BUDGET, "fever": FEVER, "frogText": FROG,
          "small": ordinary(bad), "exercise": night(bad), "solution": night(good), "member": night(good, True),
          "limitBefore": night(before, True), "limitBeforeShort": night(before, True, 3), "limitAfter": night(after, True)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
