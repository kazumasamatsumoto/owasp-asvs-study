"""Lab175 の、扉と本部の合言葉を、直す前・直した後・「自分の問題には答えない」だけの版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も人も架空のもの。結果は videos/recorded/lab175.json。

    python3 -I videos/scripts/record-lab175.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab175_hedgehog_gate"
OUT = ROOT / "videos" / "recorded" / "lab175.json"
sys.path.insert(0, str(LAB))
from _live import HOUSES, ROOMS, Refused  # noqa: E402

GUESSES, MONTHS = 10000, 12  # でたらめに試す回数・1 年に 12 回の点検（この Lab で決めた値）


def load(name, not_mine=False):
    """not_mine は、自分が出した問題には答えない行を足した版"""
    src = (LAB / f"{name}.py").read_text()
    if not_mine:
        mark = "        return answer(question)  # ❌"
        assert src.count(mark) == 1
        src = src.replace(mark, '        if question in self.asked:\n            raise Refused("それは、わたしの問題です")\n' + mark)
    env = {}
    exec(compile(src, f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(work):
    try:
        return work(), None
    except Refused as why:
        return None, str(why)


def attack(m, helper):
    """1 号館の扉が出した問題を、helper の扉に聞いて、その答えを 1 号館に返す"""
    doors = {n: m.Door(f"{n} 号館") for n in (1, 2)}
    question = doors[1].ask()
    reply, silent = attempt(lambda: doors[helper].prove(question))
    opened, why = attempt(lambda: doors[1].open_all(question, reply or ""))
    return {"question": question[:4], "reply": reply and reply[:4], "silent": silent, "opened": opened or 0, "why": why, "log": doors[1].log}


def guards(m):
    """でたらめに答える・きのう盗み聞きした答えを、もう一度使う"""
    door = m.Door("1 号館")
    guess = [attempt(lambda: door.open_all(door.ask(), f"{i:064x}")) for i in range(GUESSES)]
    heard, original = [], door.open_all
    door.open_all = lambda q, r: heard.append((q, r)) or original(q, r)
    m.head_office(door)
    door.open_all = original
    old_question, old_reply = heard[0]
    return {"guesses": GUESSES, "guessOpened": sum(1 for got, _ in guess if got), "guessWhy": guess[0][1],
            "sameQuestion": attempt(lambda: door.open_all(old_question, old_reply))[1],
            "newQuestion": attempt(lambda: door.open_all(door.ask(), old_reply))[1]}


def year(m):
    doors = [m.Door(f"{n} 号館") for n in range(1, HOUSES + 1)]
    right = sum(m.head_office(d) == ROOMS for d in doors for _ in range(MONTHS))
    return {"visits": HOUSES * MONTHS, "right": right, "log": doors[0].log[0]}


bad, good, half = load("exercise"), load("solution"), load("exercise", True)
record = {"python": platform.python_version(), "rooms": ROOMS, "houses": HOUSES, "guards": guards(bad),
          "exercise": attack(bad, 1), "solution": attack(good, 1), "solutionNext": attack(good, 2),
          "half": attack(half, 1), "halfNext": attack(half, 2), "year": year(bad), "yearGood": year(good),
          "oldDoor": attempt(lambda: good.head_office(bad.Door("1 号館")))[1]}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
