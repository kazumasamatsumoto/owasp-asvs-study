"""Lab130 の「番号が空の申込書から本人を探す」を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

全部、手元のメモリの中だけ。人も保険の窓口も病院も架空のもの。結果は videos/recorded/lab130.json。

    python3 -I videos/scripts/record-lab130.py
"""
import importlib.util
import json
import sys
from dataclasses import asdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab130_same_birthday"
OUT = ROOT / "videos" / "recorded" / "lab130.json"
sys.path.insert(0, str(LAB))
from _clinic import FORMS, PEOPLE, build, link_all  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab130_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


registry, forms = build()


def play(name):
    links = link_all(target(name), registry, forms)
    wrong = [i for i, (f, p) in enumerate(links) if p and p.number != f.owner]
    lost = [i for i in wrong if registry.by_number[links[i][0].owner].allergy != "なし" and links[i][1].allergy == "なし"]
    return {"hanako": asdict(links[0][1]) if links[0][1] else None, "wrong": wrong, "wrongCount": len(wrong), "allergyLost": len(lost),
            "right": sum(1 for f, p in links if p and p.number == f.owner), "asked": sum(p is None for _, p in links)}


me = registry.by_number[forms[0].owner]
record = {"people": PEOPLE, "forms": FORMS, "form": asdict(forms[0]), "me": asdict(me),
          "same": [asdict(p) for p in registry.search(kana=me.kana, birth=me.birth)],
          **{k: play(k) for k in ("exercise", "halfway", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
