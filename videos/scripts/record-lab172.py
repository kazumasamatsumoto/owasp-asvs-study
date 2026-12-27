"""Lab172 の、倉庫と印刷屋さんを、直す前・直した後・番号を注文の紙に書いてもらう版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。お店も倉庫も人も架空のもの。結果は videos/recorded/lab172.json。

    python3 -I videos/scripts/record-lab172.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab172_elephant_errand"
OUT = ROOT / "videos" / "recorded" / "lab172.json"
sys.path.insert(0, str(LAB))
from _live import BOXES, PRINTER, Box, Member, Refused  # noqa: E402

HOMES, SHOPS, MONTHS = 460, 120, 12  # お客さんの家の数・印刷屋さんを使うお店の数・1 年の月の数（この Lab で決めた値）
HANAKO = Member("花子", 417, "みなと町 1-1")
KAGEROU = Member("カゲロウ", 902, "かげ町 9-9")
BOX = "neko-rusuban"
KEYS = ["植木ばちの下", "郵便受けの中", "物置のかぎ箱", "自転車のかご"]
LOGIN = "member.number)  # ✅ だれのお使いか"
ASKED = 'int(form["number"]))'


def load(name, old="", new=""):
    """old を渡すと、その部分を new に変えた版を動かす"""
    src = (LAB / f"{name}.py").read_text()
    assert old in src
    env = {}
    exec(compile(src.replace(old, new) if old else src, f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def homes():
    return [{"home": f"みなと町 {i // 20 + 1}-{i % 20 + 1}", "away": f"{i % 27 + 1} 日から {i % 27 + 1 + i % 3 + 1} 日", "key": KEYS[i % len(KEYS)]} for i in range(HOMES)]


def attempt(do):
    try:
        return do()
    except Refused as why:
        return str(why)


def send(m, member, form):
    got = attempt(lambda: m.order(member, form))
    if isinstance(got, str):
        return {"reply": got, "homes": 0, "to": None}
    return {"reply": "送りました", "homes": len(got["pages"]), "to": got["to"], "first": got["pages"][:3]}


def attack(m):
    BOXES.clear()
    box = BOXES.add(Box(BOX, HANAKO.name, homes()))
    out = {"noNote": send(m, HANAKO, {"box": BOX, "number": HANAKO.number})}  # 許可の紙に書く前
    m.permit(box, HANAKO)
    out["note"] = box.notes[0]
    direct = attempt(lambda: m.open_box(BOX, KAGEROU.name))
    out["direct"] = {"reply": direct if isinstance(direct, str) else "開いた"}
    out["hanako"] = {**send(m, HANAKO, {"box": BOX, "number": HANAKO.number}), "log": box.log[-1]}
    before = len(box.log)
    out["kagerou"] = {**send(m, KAGEROU, {"box": BOX, "number": KAGEROU.number}), "log": box.log[-1] if len(box.log) > before else None}
    before = len(box.log)
    out["forged"] = {**send(m, KAGEROU, {"box": BOX, "number": HANAKO.number}), "log": box.log[-1] if len(box.log) > before else None}
    return out


def shops():
    BOXES.clear()
    members = [Member(f"店長{i + 1}", 300 + i, f"みなと町 {i + 1}-1") for i in range(SHOPS)]
    return [(x, BOXES.add(Box(f"shop-{i + 1}", x.name, [f"{x.name}の予定 {n + 1}" for n in range(30)]))) for i, x in enumerate(members)]


def year(m):
    """ふつうの 1 年。どのお店も、月に 1 回、自分の箱を刷ってもらう"""
    pairs, right = shops(), 0
    for member, box in pairs:
        m.permit(box, member)
    for _ in range(MONTHS):
        for member, box in pairs:
            right += m.order(member, {"box": box.name}) == {"to": member.address, "pages": box.pages}
    return {"shops": SHOPS, "orders": SHOPS * MONTHS, "right": right}


def old_notes(old, new):
    """直す前に書いた許可の紙は、そのままだと使えない。書き直すと、また届く"""
    pairs = shops()
    for member, box in pairs:
        old.permit(box, member)
    refused = sum(send(new, member, {"box": box.name})["homes"] == 0 for member, box in pairs)
    for member, box in pairs:
        box.notes.clear()
        new.permit(box, member)
    return {"refused": refused, "after": sum(send(new, member, {"box": box.name})["homes"] == 30 for member, box in pairs)}


bad, good, asked = load("exercise"), load("solution"), load("solution", LOGIN, ASKED)
record = {"python": platform.python_version(), "homes": HOMES, "exercise": attack(bad), "solution": attack(good), "asked": attack(asked),
          "year": year(bad), "yearGood": year(good), "oldNotes": old_notes(bad, good)}
record["sameLog"] = record["exercise"]["hanako"]["log"] == record["exercise"]["kagerou"]["log"]
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
