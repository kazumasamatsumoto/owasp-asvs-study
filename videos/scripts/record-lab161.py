"""Lab161 の割り勘アプリを、直す前・直した後・主役は払わない版・1 件ずつ受け止める版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。アプリも会も架空のもの。結果は videos/recorded/lab161.json。

    python3 -I videos/scripts/record-lab161.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab161_zero_slices"
OUT = ROOT / "videos" / "recorded" / "lab161.json"
sys.path.insert(0, str(LAB))
from _live import HANAKO, HANAKO_ORDER, KAGEROU, KAGEROU_ORDER, PER_NIGHT, orders  # noqa: E402

NIGHTS = 3
BEFORE = 4  # カゲロウさんの前に並んでいた会の数


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def message(call, *args):
    try:
        call(*args)
    except Exception as e:  # 記録のために、何のエラーかを書きとめる
        return f"{type(e).__name__}: {e}"
    return None


def run(source, bad=KAGEROU_ORDER, widen=lambda item: item):
    """3 日分。1 日目の 5 番目にカゲロウさん、6 番目に花子さんが並ぶ。毎晩 1 回、精算を動かす"""
    m = fresh(source)
    queue, bills, nights, reply, waited = [], {}, [], None, {}
    for night in range(1, NIGHTS + 1):
        today = orders(night)
        if night == 1:
            today = [*today[:BEFORE], bad, HANAKO_ORDER, *today[BEFORE:PER_NIGHT - 2]]
        for item in today:
            waited[item[0]] = item[1]
            r = message(m.order, queue, *(item if item is bad else widen(item)))
            if item is bad:
                reply = r
        before = len(bills)
        error = message(m.settle, queue, bills)
        nights.append({"sent": len(bills) - before, "error": error, "head": queue[0][0] if queue else None,
                       "waiting": len([q for q in queue if q[0] != KAGEROU])})
    others = {k: v for k, v in waited.items() if k != KAGEROU}
    late = [k for k in others if k not in bills]
    return {"groups": len(others), "reply": reply, "nights": nights, "sent": len(others) - len(late), "waiting": len(late),
            "yen": sum(others[k] for k in late), "hanako": bills.get(HANAKO)}


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()

# 直す前を、ふつうの割り勘と、マイナスの人数で試す
m = fresh(bad)
queue, bills = [], {}
for item in orders(1):
    m.order(queue, *item)
m.settle(queue, bills)
small = {"ordinary": sum(bills[name] == total // people for name, total, people in orders(1)), "of": len(orders(1)), "negative": message(m.order, [], KAGEROU, 48000, -1)}

# クイズ：直した後に、「主役は払わない」を足す。人数の確かめは、直したまま
guest = change(good, "def order(queue, name, total, people):", "def order(queue, name, total, people, guests=0):")
guest = change(guest, "queue.append((name, total, people))", "queue.append((name, total, people, guests))")
guest = change(guest, "name, total, people = queue[0]", "name, total, people, guests = queue[0]")
guest = change(guest, "total // people", "total // (people - guests)")
g = fresh(guest)
queue, bills = [], {}
g.order(queue, "花子さんの誕生日会", 42000, 8, 1)
g.settle(queue, bills)

# もっとよい形：1 件ずつ受け止めて、だめな 1 件だけを横によける（人数の確かめは、直す前のまま）
aside = change(bad, "        bills[name] = total // people\n", "        try:\n            bills[name] = total // people\n        except Exception:\n            aside.append(name)\n")
aside = change(aside, "def settle(", "aside = []\n\n\ndef settle(")
a = run(aside)
am = fresh(aside)
queue = [orders(1)[0], KAGEROU_ORDER, HANAKO_ORDER]
am.settle(queue, {})
a["aside"] = am.aside

record = {"python": platform.python_version(), "small": small, "exercise": run(bad), "solution": run(good),
          "guest": {**run(guest, bad=(KAGEROU, 48000, 1, 1)), "birthday": bills}, "aside": a}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
