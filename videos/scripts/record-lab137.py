"""Lab137 の「コピーを作る」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。学校もテストも架空のもの。結果は videos/recorded/lab137.json。

    python3 -I videos/scripts/record-lab137.py
"""
import importlib.util
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab137_copy_machine"
OUT = ROOT / "videos" / "recorded" / "lab137.json"
sys.path.insert(0, str(LAB))
from _school import STUDENTS, can_read, exam_season, publish_old  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab137_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def look(shelf, exams):
    math = next(e for e in exams if (e["grade"], e["subject"]) == (2, "数学"))
    return {"seen": [can_read(shelf, "生徒", e["now"]) for e in exams],
            "math": {f"{g}:{k}": can_read(shelf, g, math[k]) for g in ("先生", "生徒") for k in ("old", "now")},
            "viewers": {k: sorted(math[k].viewers) for k in ("old", "now")},
            "listing": [d.title for d in shelf.listing("生徒")]}


def run(name):
    shelf, exams = exam_season(target(name))
    before = look(shelf, exams)
    publish_old(exams)  # 去年のテストだけを、勉強用に、生徒へ見せる
    return {"copied": [e["copied"] for e in exams], "names": [[e["grade"], e["subject"]] for e in exams],
            "before": before, "after": look(shelf, exams)}


record = {"python": platform.python_version(), "students": STUDENTS,
          **{k: run(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for k in ("exercise", "halfway", "solution"):
    r = record[k]
    print(k, "copied", sum(r["copied"]), "/", len(r["copied"]), "seen", sum(r["before"]["seen"]), "→", sum(r["after"]["seen"]),
          r["before"]["math"], r["before"]["viewers"], r["after"]["viewers"], r["before"]["listing"][:3])
