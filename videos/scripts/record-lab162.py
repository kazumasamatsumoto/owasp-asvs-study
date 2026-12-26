"""Lab162 の旅館の予約サイトを、直す前・直した後・日にちの変更を足した版・数え直す版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。旅館も人も架空のもの。結果は videos/recorded/lab162.json。

    python3 -I videos/scripts/record-lab162.py
"""
import json
import platform
import random
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab162_parrot_return"
OUT = ROOT / "videos" / "recorded" / "lab162.json"
sys.path.insert(0, str(LAB))
from _live import HANAKO, KAGEROU, PRESSES, PRICE, ROOMS, guests, new_inn, waiting  # noqa: E402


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


def free_of(m, inn):
    return m.free(inn) if hasattr(m, "free") else inn.free


def run(source, press="cancel"):
    """満室にして、カゲロウさんが 80 回押し、キャンセル待ちの 200 組が順に予約を試す"""
    m = fresh(source)
    inn, other = new_inn(), new_inn()
    for name in guests():
        m.book(inn, name)
    number = m.book(inn, KAGEROU)
    full = {"free": free_of(m, inn), "next": message(m.book, inn, "次の人")}
    frees, replies = [], []
    for _ in range(PRESSES):
        args = (inn, number, KAGEROU) if press == "cancel" else (inn, other, number, KAGEROU)
        replies.append(message(getattr(m, press), *args))
        frees.append(free_of(m, inn))
    tried = {name: message(m.book, inn, name) for name in waiting()}
    live = [b["name"] for b in inn.bookings if b["state"] == "予約中"]
    without = live[ROOMS:]  # 着いた人から、予約の順に部屋へ案内する
    return {"full": full, "frees": frees, "accepted": replies.count(None), "refused": len(replies) - replies.count(None),
            "reply": next((r for r in replies if r), None), "newBookings": list(tried.values()).count(None),
            "bookings": len(live), "without": len(without), "yen": len(without) * PRICE,
            "hanakoReply": tried[HANAKO], "hanakoHasNoRoom": HANAKO in without}


def ordinary(source, days=365):
    """ふつうの 1 年分。予約が入り、1 割ほどが 1 回だけ取り消す。毎日、空きの数を、予約中の数とくらべる"""
    m, r = fresh(source), random.Random(162)
    right = booked = cancelled = 0
    for _ in range(days):
        inn = new_inn()
        for i in range(r.randint(40, ROOMS)):
            n = m.book(inn, f"客{i}")
            booked += 1
            if r.random() < 0.1:
                m.cancel(inn, n, f"客{i}")
                cancelled += 1
        right += inn.free == ROOMS - sum(b["state"] == "予約中" for b in inn.bookings)
    inn = new_inn()
    m.book(inn, HANAKO)
    return {"days": days, "right": right, "booked": booked, "cancelled": cancelled, "stranger": message(m.cancel, inn, 0, KAGEROU)}


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()

# クイズ：直した後に、「日にちの変更」を足す。取り消しの確かめは、直したまま
move = good + '''

def move(inn, other, number, name):
    """元の日の部屋を返して、別の日の部屋を取る"""
    booking = inn.bookings[number]
    if booking["name"] != name:
        raise ValueError("ご本人の予約ではありません")
    booking["state"] = "日にち変更"
    inn.free += 1
    return book(other, name)
'''

# もっとよい形：空きを足し引きせず、毎回数え直す（取り消しの確かめは、直す前のまま）
count = change(bad, "    if inn.free < 1:", "    if free(inn) < 1:")
count = change(count, "    inn.free -= 1\n", "")
count = change(count, "    inn.free += 1\n", "")
count += '''

def free(inn):
    return inn.rooms - sum(b["state"] == "予約中" for b in inn.bookings)
'''

record = {"python": platform.python_version(), "rooms": ROOMS, "price": PRICE, "presses": PRESSES, "small": ordinary(bad),
          "exercise": run(bad), "solution": run(good), "move": run(move, "move"), "count": run(count)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
