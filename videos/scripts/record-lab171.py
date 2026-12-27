"""Lab171 の、銀行の受付を、直す前・直した後・番号だけを見る版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。水族館も銀行も人も架空のもの。結果は videos/recorded/lab171.json。

    python3 -I videos/scripts/record-lab171.py
"""
import json
import platform
import sys
from dataclasses import replace
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab171_missing_page"
OUT = ROOT / "videos" / "recorded" / "lab171.json"
sys.path.insert(0, str(LAB))
from _live import Aquarium, Bank  # noqa: E402

BATCH, DAYS = 30, 240  # 1 回に送る振り込みの数（昼と夕方の 2 回）と、1 年の日数（この Lab で決めた値）
POOL = ("振り込み", "ペンギンのプール", "にせの工務店", 48_000_000)
STOP = ("取り消し", "ペンギンのプール", "", 0)
SHOPS = ["魚屋さん", "氷屋さん", "電気の会社", "水道局", "印刷屋さん", "おみやげ工場"]
END_CHECK = '''    if not lines or lines[-1].kind != "おわり":  # ✅ 最後の行が、届いたか
        raise Refused("「おわり」が、無い")
'''


def load(name, cut=""):
    """cut を渡すと、その部分を消した版を動かす"""
    src = (LAB / f"{name}.py").read_text()
    assert cut in src
    env = {}
    exec(compile(src.replace(cut, ""), f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def pays(when, n=BATCH):
    return [("振り込み", f"{when}-{i + 1}", SHOPS[i % len(SHOPS)], 8_000 + (when * 37 + i * 61) % 90 * 1_000) for i in range(n)]


def noon(make):
    """昼の分。30 件の中に、にせの請求書の 4,800 万円が入っている"""
    aq, bank = Aquarium(), Bank(make().accept)
    bank.receive(aq.send([*pays(1, BATCH - 1), POOL]))
    return aq, bank


def result(bank, lines):
    """夕方の分が届いてから、次の朝 9 時まで"""
    reply = bank.receive(lines)
    now = bank.nine_oclock()
    return {"arrived": len(lines), "reply": reply, "sent": len(now), "yen": sum(y for _, (_, y) in now),
            "pool": sum(y for s, (_, y) in now if s == POOL[1])}


def attack(make):
    out = {}
    evening = [*pays(2)[:20], STOP, *pays(2)[20:]]  # 取り消しは、21 番目の行
    aq, bank = noon(make)
    lines = aq.send(evening)
    stop = next(x for x in lines if x.kind == "取り消し")
    out["numbers"] = {"first": lines[0].number, "stop": stop.number, "last": lines[-1].number, "count": len(lines)}
    out["normal"] = result(bank, lines)

    aq, bank = noon(make)
    lines = aq.send(evening)
    out["drop"] = result(bank, [x for x in lines if x.kind != "取り消し"])
    if bank.hold:
        out["again"] = result(bank, lines)  # 電話で確かめて、同じ行を送り直す

    aq, bank = noon(make)
    lines = aq.send(evening)
    out["rewrite"] = result(bank, [replace(lines[0], to="カゲロウさん"), *lines[1:]])
    aq, bank = noon(make)
    lines = aq.send(evening)
    out["twice"] = result(bank, [lines[0], *lines])

    # 取り消しが、いちばん最後の指示。後ろの 2 行（取り消しと、おわり）を捨てる
    aq, bank = noon(make)
    lines = aq.send([*pays(2), STOP])
    out["tail"] = {**result(bank, lines[:-2]), "first": lines[0].number, "lastArrived": lines[-3].number, "cut": [x.number for x in lines[-2:]]}
    return out


def year(make):
    """ふつうの 1 年。10 日に 1 回は、昼に送った最初の 1 件を、夕方に取り消す"""
    aq, bank = Aquarium(), Bank(make().accept)
    right = 0
    for day in range(DAYS):
        first, second = pays(day * 2 + 1), pays(day * 2 + 2)
        want = {(s, (to, y)) for _, s, to, y in [*first, *second]}
        bank.receive(aq.send(first))
        if day % 10 == 0:
            second.append(("取り消し", first[0][1], "", 0))
            want.discard((first[0][1], first[0][2:]))
        bank.receive(aq.send(second))
        right += set(bank.nine_oclock()) == want
    return {"days": DAYS, "right": right, "pays": DAYS * BATCH * 2, "lines": aq.number}


def exercise():
    return load("exercise")


def solution():
    return load("solution")


def number_only():
    return load("solution", END_CHECK)


record = {"python": platform.python_version(), "exercise": attack(exercise), "solution": attack(solution),
          "numberOnly": attack(number_only), "year": year(exercise), "yearGood": year(solution)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
