"""Lab142 の町内会のアプリで、係の太郎さんが「代表」を招待した時の返事を、直す前（exercise）と直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。町内会も人もお金も架空のもの。結果は videos/recorded/lab142.json。

    python3 -I videos/scripts/record-lab142.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab142_spare_key"
OUT = ROOT / "videos" / "recorded" / "lab142.json"
sys.path.insert(0, str(LAB))
from _club import FUND, LABEL, Club  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab142_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.invite


def row(call, answer):
    return {"call": call, "status": answer[0], "message": answer[1]}


record = {"fund": FUND, "labels": LABEL}
for name in ("exercise", "solution"):
    invite, club = target(name), Club()
    rows = [row(f'pay("taro", {FUND:_})', club.pay("taro", FUND)),
            row('invite("taro", "taro2", "owner")', invite(club, "taro", "taro2", "owner"))]
    if "taro2" in club.members:
        rows.append(row(f'pay("taro2", {FUND:_})', club.pay("taro2", FUND)))
    rows.append(row('invite("taro", "jiro", "member")', invite(club, "taro", "jiro", "member")))
    record[name] = {"rows": rows, "fund_after": club.fund, "owners": [m for m in club.members if club.role_of(m) == "owner"]}

# クイズ：直す前のアプリで、招待した後に、太郎さんだけを外す
club = Club()
target("exercise")(club, "taro", "taro2", "owner")
club.remove("taro")
record["removed"] = {"members": {m: club.role_of(m) for m in club.members}, "invited_by_taro": club.invited_by("taro"),
                     "pay": row(f'pay("taro2", {FUND:_})', club.pay("taro2", FUND)), "fund_after": club.fund}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
