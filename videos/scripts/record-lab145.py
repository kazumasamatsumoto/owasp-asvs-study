"""Lab145 の同窓会アプリに、400 人分の答えを届けた結果を、直す前（exercise）・"false" だけ特別に扱う版・直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。同窓会も人も架空のもの。結果は videos/recorded/lab145.json。

    python3 -I videos/scripts/record-lab145.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab145_any_paper"
OUT = ROOT / "videos" / "recorded" / "lab145.json"
sys.path.insert(0, str(LAB))
from _reunion import members, roster  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab145_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


bad, good = target("exercise").save, target("solution").save


def special(member, form):
    """クイズ用："false" のときだけ、特別に False にする版"""
    if form.get("show_address") == "false":
        member["show"] = False
        return 200, "保存しました"
    return bad(member, form)


record = {}
for name, save in (("exercise", bad), ("special", special), ("solution", good)):
    people, answers = members()
    status = message = None
    for i, (person, answer) in enumerate(zip(people, answers)):
        if answer is not None:
            got = save(person, {"show_address": answer})
            if i == 0:
                status, message = got
    count = {}
    for key, label in (("true", "yes"), ("false", "no"), (None, "none")):
        group = [p["show"] for p, a in zip(people, answers) if a == key]
        count[label] = {"people": len(group), "shown": sum(group)}
    words = {}
    for word in ("true", "false", "False", "0", "no", "off", ""):
        one = members()[0][0]
        words[word] = {"status": save(one, {"show_address": word})[0], "show": one["show"]}
    one = members()[0][0]
    save(one, {"show_address": False})
    record[name] = {"status": status, "message": message, "hanako": roster(people)[0], "roster": roster(people)[:6], "answers": answers[:6], "count": count, "words": words, "realFalse": one["show"]}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
