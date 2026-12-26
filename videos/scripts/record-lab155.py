"""Lab155 の承認の画面を、直す前・ESC だけ取り除く版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も申請も架空のもの。結果は videos/recorded/lab155.json。

    python3 -I videos/scripts/record-lab155.py
"""
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab155_obeyed_letter"
OUT = ROOT / "videos" / "recorded" / "lab155.json"
sys.path.insert(0, str(LAB))
from _office import ERASE, NORMAL, RETURN_ONLY, hanako, screen  # noqa: E402


def measure(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    show = env["show"]

    def one(r):
        line = show(r)
        return {"raw": repr(line)[1:-1], "screen": screen(line), "again": screen(show(r)), "data": r.yen, "paid": hanako(r, line)}

    same = sum(screen(show(r)) == [f"{r.yen:,} 円 / {r.to} / {r.note}"] for r in NORMAL)
    return {"erase": one(ERASE), "returnOnly": one(RETURN_ONLY),
            "normal": {"tried": len(NORMAL), "same": same, "paid": sum(hanako(r, show(r)) == r.yen for r in NORMAL)}}


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
assert bad.count("    return line") == 1
esc = bad.replace("    return line", '    line = line.replace("\\x1b", "")\n    return line')
record = {"python": platform.python_version(), "to": ERASE.to, "note": repr(ERASE.note)[1:-1],
          "sample": [screen(f"{r.yen:,} 円 / {r.to} / {r.note}")[0] for r in NORMAL[:4]],
          "exercise": measure(bad), "escOnly": measure(esc), "solution": measure(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
