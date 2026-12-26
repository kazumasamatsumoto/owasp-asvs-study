"""Lab160 の結婚式場のアルバムを、直す前・直した後・次の年も使う版・上書きを断る版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。式場も夫婦も架空のもの。結果は videos/recorded/lab160.json。

    python3 -I videos/scripts/record-lab160.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab160_kimono_sign"
OUT = ROOT / "videos" / "recorded" / "lab160.json"
sys.path.insert(0, str(LAB))
from _live import HANAKO, HANAKO_DAY, KAGEROU, KAGEROU_DAY, PHOTOS, days, shoot, weddings  # noqa: E402

HALLS = 100  # 同じアプリを使う式場の数


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def lost(m, books):
    """books の順にしまい、自分のカードで開くと自分の写真ではない組を数える"""
    albums, first = {}, None
    for i, (day, couple) in enumerate(books):
        if first is None and m.album_name(*day) in albums:
            first = [*day]
        m.save(albums, *day, [couple])
    return [(day, couple) for day, couple in books if m.open_album(albums, *day) != [couple]], first


def measure(source):
    m = fresh(source)
    albums = {}
    m.save(albums, *HANAKO_DAY, shoot(HANAKO))
    before = m.open_album(albums, *HANAKO_DAY)
    m.save(albums, *KAGEROU_DAY, shoot(KAGEROU))
    after = m.open_album(albums, *HANAKO_DAY)
    left = sum(p.startswith(HANAKO) for photos in albums.values() for p in photos)
    names = {}
    for day in days():
        names.setdefault(m.album_name(*day), []).append(day)
    pairs = [v for v in names.values() if len(v) > 1]
    total, bad, firsts = 0, 0, []
    for hall in range(HALLS):
        books = weddings(seed=160 + hall)
        gone, first = lost(m, books)
        total += len(books)
        bad += len(gone)
        firsts.append(first)
    return {"name": {"hanako": m.album_name(*HANAKO_DAY), "kagerou": m.album_name(*KAGEROU_DAY)}, "photos": PHOTOS, "before": before[:3], "after": after[:3], "hanakoLeft": left, "albums": len(albums),
            "pairs": pairs, "biggest": max(map(len, names.values())), "halls": HALLS, "couples": total, "lost": bad, "firstDay": min((x for x in firsts if x), default=None)}


def two_years(source):
    """同じアルバムの置き場を、次の年も使う"""
    m = fresh(source)
    total = bad = 0
    for hall in range(HALLS):
        this = weddings(seed=160 + hall)
        following = [(day, f"次の年の{couple}") for day, couple in weddings(seed=5160 + hall, year=2027)]
        gone, _ = lost(m, this + following)
        total += len(this)
        bad += len(gone)
    albums = {}
    m.save(albums, *HANAKO_DAY, shoot(HANAKO, 1))
    m.save(albums, *HANAKO_DAY, shoot("次の年の夫婦", 1))
    return {"couples": total, "lost": bad, "hanako": m.open_album(albums, *HANAKO_DAY)}


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


# もっとよい形：もうある名前には、しまわない（直す前の名前の付け方のままでも、写真は消えない）
refuse = change(bad, "    albums[album_name(month, day)] = photos", '    name = album_name(month, day)\n    if name in albums:\n        raise FileExistsError(f"{name} は、もうあります")\n    albums[name] = photos')
m = fresh(refuse)
albums = {}
m.save(albums, *HANAKO_DAY, shoot(HANAKO))
try:
    m.save(albums, *KAGEROU_DAY, shoot(KAGEROU))
    stopped = None
except FileExistsError as e:
    stopped = f"{type(e).__name__}: {e}"
record = {"python": platform.python_version(), "exercise": measure(bad), "solution": measure(good), "nextYear": two_years(good),
          "refuse": {"message": stopped, "hanakoLeft": sum(p.startswith(HANAKO) for p in m.open_album(albums, *HANAKO_DAY))}}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False))
