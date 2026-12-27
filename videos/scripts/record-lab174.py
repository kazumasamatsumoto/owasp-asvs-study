"""Lab174 の、広告の審査を、直す前・直した後・画像だけ直した版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も人も架空のもの。結果は videos/recorded/lab174.json。

    python3 -I videos/scripts/record-lab174.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab174_otter_frame"
OUT = ROOT / "videos" / "recorded" / "lab174.json"
sys.path.insert(0, str(LAB))
from _live import ADS, Ad, Refused, look, submit  # noqa: E402

CAT, CAFE = "ねこカフェ、きょう開店", "https://neko.example/"
FAKE, TRAP = "給付金 10 万円", "https://kyufu.example/"
START, EVERY, TIMES, READERS = 8 * 60, 6, 80, 23  # 朝 8 時から 6 分おきに 80 回、1 回に 23 人が QR を読む（この Lab で決めた値）
YEAR, FIXES = 2400, 40  # 1 年の広告の数・40 本に 1 本は、合格の後に開店の時刻を直す


def load(name, picture_only=False):
    """picture_only は、画像を直したときだけ「審査待ち」に戻す行を足した版"""
    src = (LAB / f"{name}.py").read_text()
    if picture_only:
        mark = "    ad.picture = picture or ad.picture\n"
        assert src.count(mark) == 1
        src = src.replace(mark, '    if picture:\n        ad.status = "審査待ち"\n' + mark)
    env = {}
    exec(compile(src, f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(work):
    try:
        return work(), None
    except Refused as why:
        return None, str(why)


def screen(m, number):
    """朝 8 時から、画面に出し続ける。にせのページを開いた人を数える"""
    shown = trapped = 0
    first = last = why = None
    for i in range(TIMES):
        got, no = attempt(lambda: m.show(number))
        why = why or no
        if got:
            shown, first, last = shown + 1, first or got, START + i * EVERY
            trapped += READERS * (got[1] == TRAP)
    return {"shown": shown, "picture": first and first[0], "link": first and first[1], "trapped": trapped, "why": why, "last": last and f"{last // 60}:{last % 60:02d}"}


def attack(m, **change):
    ADS.clear()
    ad = submit(Ad(174, "カゲロウ", CAT, CAFE))
    m.approve(174, look(174))
    before = m.show(174)
    m.edit("カゲロウ", 174, **change)
    return {"before": before[0], "status": ad.status, **screen(m, 174)}


def guards(m):
    """はじめから にせの広告を出す（係は合格にしない）・他人の広告を直す"""
    ADS.clear()
    submit(Ad(1, "カゲロウ", FAKE, TRAP))
    submit(Ad(2, "花子", CAT, CAFE))
    return {"waiting": attempt(lambda: m.show(1))[1], "others": attempt(lambda: m.edit("カゲロウ", 2, picture=FAKE))[1]}


def year(m):
    ADS.clear()
    right = again = 0
    for n in range(YEAR):
        submit(Ad(n, f"店{n}", f"店{n}、10 時 開店", f"https://shop{n}.example/"))
        m.approve(n, look(n))
        want = f"店{n}、10 時 開店"
        if n % FIXES == 0:
            want = f"店{n}、11 時 開店"
            m.edit(f"店{n}", n, picture=want)
            if attempt(lambda: m.show(n))[1]:
                again += 1
                m.approve(n, look(n))
        right += m.show(n) == (want, f"https://shop{n}.example/")
    return {"ads": YEAR, "right": right, "again": again}


bad, good, half = load("exercise"), load("solution"), load("exercise", True)
both = {"picture": FAKE, "link": TRAP}
record = {"python": platform.python_version(), "cat": CAT, "fake": FAKE, "readers": READERS, "guards": guards(bad),
          "exercise": attack(bad, **both), "solution": attack(good, **both), "solutionLink": attack(good, link=TRAP),
          "half": attack(half, **both), "halfLink": attack(half, link=TRAP), "year": year(bad), "yearGood": year(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
