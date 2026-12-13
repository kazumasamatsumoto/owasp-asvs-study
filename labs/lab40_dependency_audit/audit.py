"""Lab 40 の小さな依存ライブラリ検査。pip-audit・npm audit と同じ考え方：部品表の「名前と版」を、既知の弱点の一覧と照らし合わせる。

アプリは動かさず、ライブラリの中身も読まない。一覧（advisories.json）は、この演習のために手元に置いた抜粋（CVSS は NVD の値）。
"""
import json
from pathlib import Path

ADVISORIES = json.loads((Path(__file__).with_name("advisories.json")).read_text(encoding="utf-8"))


def version(v: str) -> tuple:
    return tuple(int(x) for x in v.split("."))


def affected(v: str, ranges) -> bool:  # [以上, 未満] のどれかに入るか
    return any(version(lo) <= version(v) < version(hi) for lo, hi in ranges)


def audit(text: str) -> dict:
    found, unknown, checked = [], [], 0
    for line in text.splitlines():
        line = line.split("#")[0].strip()
        if not line:
            continue
        if "==" not in line:  # 版が決まっていない → 何が入るか分からないので、判定できない
            unknown.append(line)
            continue
        name, v = (s.strip() for s in line.split("=="))
        checked += 1
        for a in ADVISORIES:
            if a["package"] == name.lower().replace("_", "-") and affected(v, a["ranges"]):
                fixed = next(hi for lo, hi in a["ranges"] if version(lo) <= version(v) < version(hi))
                found.append((a["cvss"], name, v, a["id"], fixed))
    return {"checked": checked, "found": sorted(found, key=lambda f: (-f[0], f[1])), "unknown": unknown}
